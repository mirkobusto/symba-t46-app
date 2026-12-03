"""Acceptance of the privacy notice and the terms of use at registration.

* register refuses without ``accept_terms`` (400) and stores when and which version it
  accepted when it is true;
* ``POST /api/auth/accept-terms`` is for accounts that exist without an acceptance (NULL
  columns) or that accepted an older version;
* ``/me`` says whether the accepted version is the one in force;
* ``scripts/migrate_add_user_terms.py`` adds the two columns to an existing database.
"""
from __future__ import annotations

import importlib.util
from pathlib import Path

from sqlalchemy import create_engine, inspect, text

from app.auth import terms
from app.models import User

_SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "migrate_add_user_terms.py"
_spec = importlib.util.spec_from_file_location("migrate_add_user_terms", _SCRIPT)
migration = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(migration)

CREDENTIALS = {"email": "alice@example.eu", "password": "hunter2-strong"}


def _auth(token: str) -> dict:
    return {"Authorization": f"Bearer {token}"}


# ---------------------------------------------------------------------------
# Registration
# ---------------------------------------------------------------------------


def test_register_without_accept_terms_is_refused_with_a_reason(client):
    r = client.post("/api/auth/register", json=CREDENTIALS)
    assert r.status_code == 400
    assert "accept the terms of use" in r.json()["detail"]


def test_register_with_accept_terms_false_is_refused(client, db_session):
    r = client.post("/api/auth/register", json={**CREDENTIALS, "accept_terms": False})
    assert r.status_code == 400
    # no account was created: the same address can still register with the box ticked
    assert client.post("/api/auth/register", json={**CREDENTIALS, "accept_terms": True}).status_code == 201


def test_register_stores_when_and_which_version(client, db_session):
    r = client.post("/api/auth/register", json={**CREDENTIALS, "accept_terms": True})
    assert r.status_code == 201, r.text
    user = r.json()["user"]
    assert user["terms_version"] == terms.TERMS_VERSION
    assert user["terms_accepted_at"] is not None
    assert user["terms_current"] is True
    row = db_session.query(User).filter_by(email="alice@example.eu").one()
    assert row.terms_version == terms.TERMS_VERSION
    assert row.terms_accepted_at is not None


def test_refusal_does_not_hide_a_closed_registration(client, monkeypatch):
    # a closed instance keeps answering 403 to a request that carries the acceptance
    monkeypatch.setenv("SYMBA_REGISTRATION_OPEN", "false")
    monkeypatch.setenv("SYMBA_ADMIN_EMAIL", "operator@example.eu")
    r = client.post("/api/auth/register", json={**CREDENTIALS, "accept_terms": True})
    assert r.status_code == 403


# ---------------------------------------------------------------------------
# /me and /accept-terms
# ---------------------------------------------------------------------------


def _registered_token(client) -> str:
    r = client.post("/api/auth/register", json={**CREDENTIALS, "accept_terms": True})
    return r.json()["access_token"]


def test_me_exposes_terms_current(client):
    token = _registered_token(client)
    me = client.get("/api/auth/me", headers=_auth(token)).json()
    assert me["terms_current"] is True
    assert me["terms_version"] == terms.TERMS_VERSION


def test_login_exposes_terms_current(client):
    _registered_token(client)
    body = client.post("/api/auth/login", json=CREDENTIALS).json()
    assert body["user"]["terms_current"] is True


def test_account_without_acceptance_is_not_current_until_it_accepts(client, db_session):
    token = _registered_token(client)
    # an account from before the terms existed: both columns NULL
    row = db_session.query(User).filter_by(email="alice@example.eu").one()
    row.terms_accepted_at = None
    row.terms_version = None
    db_session.commit()

    me = client.get("/api/auth/me", headers=_auth(token)).json()
    assert me["terms_current"] is False
    assert me["terms_accepted_at"] is None
    assert me["terms_version"] is None

    r = client.post("/api/auth/accept-terms", headers=_auth(token))
    assert r.status_code == 200, r.text
    assert r.json()["terms_current"] is True
    assert r.json()["terms_version"] == terms.TERMS_VERSION
    assert r.json()["terms_accepted_at"] is not None
    db_session.expire_all()
    row = db_session.query(User).filter_by(email="alice@example.eu").one()
    assert row.terms_version == terms.TERMS_VERSION
    assert row.terms_accepted_at is not None
    assert client.get("/api/auth/me", headers=_auth(token)).json()["terms_current"] is True


def test_a_version_bump_asks_again(client, monkeypatch):
    token = _registered_token(client)
    monkeypatch.setattr(terms, "TERMS_VERSION", "2099-01-01")
    # the router imported the constant by name: patch it where it is read
    from app.routers import auth as auth_router

    monkeypatch.setattr(auth_router, "TERMS_VERSION", "2099-01-01")
    monkeypatch.setattr(auth_router, "terms_are_current", lambda v: v == "2099-01-01")

    assert client.get("/api/auth/me", headers=_auth(token)).json()["terms_current"] is False
    r = client.post("/api/auth/accept-terms", headers=_auth(token))
    assert r.json()["terms_version"] == "2099-01-01"
    assert r.json()["terms_current"] is True


def test_accept_terms_needs_a_token(client):
    r = client.post("/api/auth/accept-terms")
    assert r.status_code in (401, 403)
    assert client.post("/api/auth/accept-terms", headers=_auth("not-a-token")).status_code == 401


def test_terms_are_current_only_for_the_version_in_force():
    assert terms.terms_are_current(terms.TERMS_VERSION) is True
    assert terms.terms_are_current("2020-01-01") is False
    assert terms.terms_are_current(None) is False


# ---------------------------------------------------------------------------
# Migration script
# ---------------------------------------------------------------------------

_OLD_USERS = """
CREATE TABLE users (
    id VARCHAR(36) NOT NULL PRIMARY KEY,
    email VARCHAR(256) NOT NULL,
    password_hash VARCHAR(256) NOT NULL,
    role VARCHAR(32) NOT NULL,
    created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
)
"""


def _old_database(tmp_path) -> str:
    url = f"sqlite:///{tmp_path / 'old.db'}"
    eng = create_engine(url, future=True)
    with eng.begin() as conn:
        conn.execute(text(_OLD_USERS))
        conn.execute(text("INSERT INTO users (id, email, password_hash, role) VALUES ('u1', 'old@example.eu', 'x', 'analyst')"))
    eng.dispose()
    return url


def _columns(url: str) -> set[str]:
    eng = create_engine(url, future=True)
    try:
        return {c["name"] for c in inspect(eng).get_columns("users")}
    finally:
        eng.dispose()


def test_migration_dry_run_changes_nothing(tmp_path, capsys):
    url = _old_database(tmp_path)
    missing = migration.migrate(url, apply=False)
    assert missing == ["terms_accepted_at", "terms_version"]
    assert "terms_version" not in _columns(url)
    assert "would add column users.terms_version" in capsys.readouterr().out


def test_migration_adds_the_columns_and_keeps_existing_accounts_not_accepted(tmp_path):
    url = _old_database(tmp_path)
    assert migration.migrate(url, apply=True) == ["terms_accepted_at", "terms_version"]
    assert {"terms_accepted_at", "terms_version"} <= _columns(url)
    eng = create_engine(url, future=True)
    with eng.connect() as conn:
        row = conn.execute(text("SELECT terms_accepted_at, terms_version FROM users WHERE id = 'u1'")).one()
    eng.dispose()
    assert tuple(row) == (None, None)


def test_migration_is_idempotent(tmp_path, capsys):
    url = _old_database(tmp_path)
    migration.migrate(url, apply=True)
    capsys.readouterr()
    assert migration.migrate(url, apply=True) == []
    out = capsys.readouterr().out
    assert "users.terms_accepted_at already present" in out
    assert "users.terms_version already present" in out


def test_migration_on_a_database_without_users_does_nothing(tmp_path, capsys):
    url = f"sqlite:///{tmp_path / 'empty.db'}"
    assert migration.migrate(url, apply=True) == []
    assert "no users table yet" in capsys.readouterr().out


def test_the_migrated_table_matches_the_model(tmp_path):
    """The columns the script adds are the ones the ORM model declares."""
    url = _old_database(tmp_path)
    migration.migrate(url, apply=True)
    model_columns = {c.name for c in User.__table__.columns}
    assert model_columns == _columns(url)
