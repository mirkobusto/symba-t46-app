"""My account: download all the data (GET /api/auth/me/export) and delete the
account (DELETE /api/auth/me). Rights of access, portability and erasure."""
from __future__ import annotations

import json
import re
from datetime import UTC, datetime

from sqlalchemy import select
from sqlalchemy.orm import Session as OrmSession

from app.models import CaseDcfData, CaseRecord, CaseScoring, User

PASSWORD = "hunter2-strong"

CASE = {
    "q1": "B", "q2": "A", "decision_context": "micro", "q6a": "agriculture_agrifood_biorefineries", "q7": "B",
    "q3": {"env": True, "eco": False, "soc": False},
    "flows": [{"id": "f1", "name": "whey", "q5": "a", "notes": "price under negotiation"}],
}


def _register(client, email: str) -> dict:
    r = client.post("/api/auth/register", json={"email": email, "password": PASSWORD, "accept_terms": True})
    assert r.status_code == 201, r.text
    return {"Authorization": f"Bearer {r.json()['access_token']}"}


def _users(client, monkeypatch) -> tuple[dict, dict]:
    """Two ordinary accounts: the deployment admin is pinned to another address,
    so neither is the admin (the first user to register would be)."""
    monkeypatch.setenv("SYMBA_ADMIN_EMAIL", "operator@example.eu")
    return _register(client, "alice@example.eu"), _register(client, "bob@example.eu")


def _save_full_case(client, headers: dict, name: str = "Valley") -> dict:
    """A saved case with network content and a scoring, shared."""
    r = client.post("/api/cases", json={"name": name, "case": CASE}, headers=headers)
    assert r.status_code == 201, r.text
    saved = r.json()
    case_id = saved["id"]
    r = client.put(f"/api/dcf/{case_id}/data", headers=headers, json={
        "case_id": case_id,
        "rows_by_section": {"actors": [{"row_id": "a1", "values": {"actor.name": f"Dairy of {name}"}}]},
    })
    assert r.status_code == 200, r.text
    r = client.put(f"/api/scoring/{case_id}", headers=headers, json={
        "case_id": case_id, "source": "CIRCE", "schema_version": "1.0-draft",
        "computed_at": "2026-05-22T10:30:00",
        "indicators": [{"id": "env.gwp", "label_en": "GWP", "dimension": "env", "value": 12.3, "unit": "kg CO2-eq / FU"}],
    })
    assert r.status_code == 200, r.text
    r = client.post(f"/api/cases/{case_id}/share", headers=headers,
                    json={"shared": True, "prepared_by": "ENCO", "case_contact": "case@enco.example"})
    assert r.status_code == 200, r.text
    return r.json()


def _delete(client, headers: dict | None, password: str):
    return client.request("DELETE", "/api/auth/me", headers=headers or {}, json={"password": password})


def _stored_rows(db: OrmSession, case_ids: list[str]) -> tuple[int, int, int]:
    cases = db.execute(select(CaseRecord).where(CaseRecord.id.in_(case_ids))).scalars().all()
    dcf = db.execute(select(CaseDcfData).where(CaseDcfData.case_id.in_(case_ids))).scalars().all()
    scoring = db.execute(select(CaseScoring).where(CaseScoring.case_id.in_(case_ids))).scalars().all()
    return len(cases), len(dcf), len(scoring)


# ---------------------------------------------------------------------------
# Summary (what the account page counts)
# ---------------------------------------------------------------------------


def test_summary_counts_the_own_cases_and_the_shared_ones(client, monkeypatch):
    alice, bob = _users(client, monkeypatch)
    assert client.get("/api/auth/me/summary", headers=alice).json() == {"case_count": 0, "shared_count": 0}
    _save_full_case(client, alice, "First")  # shared
    client.post("/api/cases", json={"name": "Bare", "case": CASE}, headers=alice)
    _save_full_case(client, bob, "Bob valley")
    assert client.get("/api/auth/me/summary", headers=alice).json() == {"case_count": 2, "shared_count": 1}
    assert client.get("/api/auth/me/summary").status_code in {401, 403}


def test_summary_of_an_admin_is_not_every_case_on_the_server(client, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    _save_full_case(client, alice, "Alice valley")
    admin = _register(client, "operator@example.eu")
    assert len(client.get("/api/cases", headers=admin).json()) == 1  # the list shows an admin everything
    assert client.get("/api/auth/me/summary", headers=admin).json() == {"case_count": 0, "shared_count": 0}


# ---------------------------------------------------------------------------
# Export
# ---------------------------------------------------------------------------


def test_export_needs_a_token(client):
    assert client.get("/api/auth/me/export").status_code in {401, 403}


def test_export_is_a_json_attachment_with_the_date_in_its_name(client, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    r = client.get("/api/auth/me/export", headers=alice)
    assert r.status_code == 200
    assert r.headers["content-type"].startswith("application/json")
    disposition = r.headers["content-disposition"]
    assert disposition.startswith("attachment;")
    assert re.search(r'filename="symba-account-export-\d{4}-\d{2}-\d{2}\.json"', disposition)
    # the date is the day of the export, in UTC
    assert datetime.fromisoformat(re.search(r"\d{4}-\d{2}-\d{2}", disposition).group()).date() <= datetime.now(UTC).date()
    json.loads(r.text)


def test_export_holds_the_account_and_the_full_case_without_the_password_hash(client, db_session, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    saved = _save_full_case(client, alice)
    r = client.get("/api/auth/me/export", headers=alice)
    body = r.json()

    assert body["account"]["email"] == "alice@example.eu"
    assert body["account"]["role"] == "analyst"
    assert body["account"]["id"] and body["account"]["created_at"]
    # when the terms of use were accepted, and which version (the signed-up account accepted them)
    assert body["account"]["terms_accepted_at"] and body["account"]["terms_version"]
    # at least the four public fields, and never anything about the password
    assert {"id", "email", "role", "created_at"} <= set(body["account"])
    assert not any("password" in key or "hash" in key for key in body["account"])

    (case,) = body["cases"]
    assert case["id"] == saved["id"] and case["name"] == "Valley"
    assert case["slug"] == saved["slug"]
    assert case["shared"] is True and case["shared_at"]
    assert case["prepared_by"] == "ENCO" and case["case_contact"] == "case@enco.example"
    # the stored content, including what the public report leaves out
    assert case["case"]["flows"][0]["notes"] == "price under negotiation"
    assert case["dcf_data"]["data"]["rows_by_section"]["actors"][0]["values"]["actor.name"] == "Dairy of Valley"
    assert case["scoring"]["source"] == "CIRCE"
    assert case["scoring"]["data"]["indicators"][0]["value"] == 12.3

    stored_hash = db_session.execute(select(User.password_hash).where(User.email == "alice@example.eu")).scalar_one()
    assert stored_hash and stored_hash not in r.text
    assert "password" not in r.text.lower()


def test_export_of_a_case_without_dcf_or_scoring_or_sharing(client, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    r = client.post("/api/cases", json={"name": "Bare", "case": CASE}, headers=alice)
    assert r.status_code == 201
    (case,) = client.get("/api/auth/me/export", headers=alice).json()["cases"]
    assert case["dcf_data"] is None and case["scoring"] is None
    assert case["shared"] is False and case["shared_at"] is None


def test_export_has_only_the_own_cases(client, monkeypatch):
    alice, bob = _users(client, monkeypatch)
    mine = _save_full_case(client, alice, "Alice valley")
    theirs = _save_full_case(client, bob, "Bob valley")
    body = client.get("/api/auth/me/export", headers=alice).json()
    assert [c["id"] for c in body["cases"]] == [mine["id"]]
    assert theirs["id"] not in json.dumps(body) and "bob@example.eu" not in json.dumps(body)
    assert "Dairy of Bob valley" not in json.dumps(body)


def test_export_of_an_account_with_no_cases(client, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    body = client.get("/api/auth/me/export", headers=alice).json()
    assert body["cases"] == [] and body["account"]["email"] == "alice@example.eu"


def test_an_admin_exports_only_their_own_cases(client, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    _save_full_case(client, alice, "Alice valley")
    admin = _register(client, "operator@example.eu")
    assert client.get("/api/auth/me/export", headers=admin).json()["cases"] == []


# ---------------------------------------------------------------------------
# Delete
# ---------------------------------------------------------------------------


def test_delete_needs_a_token(client):
    assert _delete(client, None, PASSWORD).status_code in {401, 403}


def test_delete_with_the_wrong_password_is_401_and_removes_nothing(client, db_session, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    saved = _save_full_case(client, alice)
    r = _delete(client, alice, "not-the-password")
    assert r.status_code == 401
    # the page tells a wrong password from an expired token by this exact detail
    # (WRONG_PASSWORD_DETAIL in frontend/src/services/api.ts)
    assert r.json()["detail"] == "Invalid credentials"
    assert _stored_rows(db_session, [saved["id"]]) == (1, 1, 1)
    # the token still works: a wrong password is not an expired session
    assert client.get("/api/auth/me", headers=alice).status_code == 200


def test_delete_without_a_password_is_422(client, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    assert client.request("DELETE", "/api/auth/me", headers=alice).status_code == 422
    assert client.request("DELETE", "/api/auth/me", headers=alice, json={"password": ""}).status_code == 422


def test_delete_removes_the_account_its_cases_and_their_content(client, db_session, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    first = _save_full_case(client, alice, "First")
    second = _save_full_case(client, alice, "Second")
    ids = [first["id"], second["id"]]
    assert _stored_rows(db_session, ids) == (2, 2, 2)

    r = _delete(client, alice, PASSWORD)
    assert r.status_code == 204 and r.content == b""

    db_session.expire_all()
    assert _stored_rows(db_session, ids) == (0, 0, 0)
    assert db_session.execute(select(User).where(User.email == "alice@example.eu")).scalar_one_or_none() is None
    # the token no longer opens anything, and the address can register again
    assert client.get("/api/auth/me", headers=alice).status_code == 401
    assert client.post("/api/auth/login", json={"email": "alice@example.eu", "password": PASSWORD}).status_code == 401
    assert client.post("/api/auth/register", json={
        "email": "alice@example.eu", "password": PASSWORD, "accept_terms": True}).status_code == 201


def test_a_shared_report_stops_being_readable(client, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    saved = _save_full_case(client, alice)
    for key in (saved["slug"], saved["id"]):
        assert client.get(f"/api/public/report/{key}").status_code == 200
    assert _delete(client, alice, PASSWORD).status_code == 204
    for key in (saved["slug"], saved["id"]):
        assert client.get(f"/api/public/report/{key}").status_code == 404


def test_delete_leaves_the_other_accounts_and_their_cases_untouched(client, db_session, monkeypatch):
    alice, bob = _users(client, monkeypatch)
    _save_full_case(client, alice, "Alice valley")
    theirs = _save_full_case(client, bob, "Bob valley")

    assert _delete(client, alice, PASSWORD).status_code == 204

    db_session.expire_all()
    assert _stored_rows(db_session, [theirs["id"]]) == (1, 1, 1)
    assert client.get("/api/auth/me", headers=bob).json()["email"] == "bob@example.eu"
    assert client.get(f"/api/public/report/{theirs['slug']}").status_code == 200
    assert [c["id"] for c in client.get("/api/cases", headers=bob).json()] == [theirs["id"]]


def test_delete_leaves_cases_saved_without_an_owner(client, db_session, anonymous_save_on, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    anon = client.post("/api/cases", json={"name": "Anonymous", "case": CASE})
    assert anon.status_code == 201
    assert _delete(client, alice, PASSWORD).status_code == 204
    db_session.expire_all()
    assert _stored_rows(db_session, [anon.json()["id"]])[0] == 1


def test_an_account_with_no_cases_can_be_deleted(client, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    assert _delete(client, alice, PASSWORD).status_code == 204


def test_the_deployment_admin_cannot_be_deleted(client, db_session, monkeypatch):
    alice, _ = _users(client, monkeypatch)
    admin = _register(client, "Operator@Example.eu")  # SYMBA_ADMIN_EMAIL is compared without case
    saved = _save_full_case(client, admin, "Admin case")
    r = _delete(client, admin, PASSWORD)
    assert r.status_code == 409
    assert "admin" in r.json()["detail"].lower()
    db_session.expire_all()
    assert _stored_rows(db_session, [saved["id"]]) == (1, 1, 1)
    assert client.get("/api/auth/me", headers=admin).status_code == 200
    # an ordinary account next to it can still be deleted
    assert _delete(client, alice, PASSWORD).status_code == 204


def test_the_admin_with_a_wrong_password_gets_401_not_409(client, monkeypatch):
    _users(client, monkeypatch)
    admin = _register(client, "operator@example.eu")
    assert _delete(client, admin, "not-the-password").status_code == 401
