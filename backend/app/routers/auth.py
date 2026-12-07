"""Auth HTTP endpoints (Phase D).

  POST /api/auth/register  -> create user + return token (rate limited per client address)
  POST /api/auth/login     -> verify password + return token (rate limited per client address)
  GET  /api/auth/me        -> who am I (requires Bearer token)
  POST /api/auth/accept-terms -> record that the signed-in account accepts the
                                 current privacy notice and terms of use
  GET  /api/auth/me/summary -> how many cases the account owns (for the account page)
  GET  /api/auth/me/export -> everything the account holds, as a JSON file (access / portability)
  DELETE /api/auth/me      -> delete the account and its data, after the password (erasure)

The limits (429 with Retry-After) are in ``app.auth.ratelimit``.

The Bearer dependency lives in ``app.auth.deps`` and is reused by
protected routers (e.g. ``cases.py`` once ownership is wired up).
"""
from __future__ import annotations

import json
import os
from datetime import UTC, datetime
from typing import Any

from fastapi import APIRouter, Depends, HTTPException, Response, status
from fastapi.encoders import jsonable_encoder
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import delete, func, select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session as OrmSession

from app.auth import create_access_token, hash_password, verify_password
from app.auth.deps import get_current_user
from app.auth.ratelimit import limit_login, limit_register
from app.auth.terms import TERMS_VERSION, terms_are_current
from app.db import get_db
from app.models import CaseDcfData, CaseRecord, CaseScoring, User

router = APIRouter(tags=["auth"])


# ---------------------------------------------------------------------------
# DTOs
# ---------------------------------------------------------------------------


class RegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=8, max_length=128)
    # The box ticked on the form: "I have read the privacy notice and accept the terms of
    # use". Absent counts as not accepted, so the answer is a 400 with a reason, not a 422.
    accept_terms: bool = False


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(..., min_length=1, max_length=128)


class UserPublic(BaseModel):
    id: str
    email: str
    role: str
    created_at: datetime
    # NULL until the account accepts the privacy notice and the terms of use
    terms_accepted_at: datetime | None = None
    terms_version: str | None = None
    # True when the accepted version is the one in force (TERMS_VERSION)
    terms_current: bool = False


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserPublic


def _to_public(user: User) -> UserPublic:
    return UserPublic(
        id=user.id,
        email=user.email,
        role=user.role,
        created_at=user.created_at,
        terms_accepted_at=user.terms_accepted_at,
        terms_version=user.terms_version,
        terms_current=terms_are_current(user.terms_version),
    )


def _now() -> datetime:
    """Naive UTC, as the other timestamps of the database (``shared_at``)."""
    return datetime.now(UTC).replace(tzinfo=None)


def _find_user_by_email(db: OrmSession, email: str) -> User | None:
    return db.execute(select(User).where(User.email == email)).scalar_one_or_none()


def _already_registered(email: str) -> HTTPException:
    return HTTPException(status_code=400, detail=f"Email {email!r} already registered")


TERMS_NOT_ACCEPTED = "You must accept the terms of use and the privacy notice to create an account"


def _registration_closed() -> bool:
    return (os.environ.get("SYMBA_REGISTRATION_OPEN") or "true").strip().lower() in {"false", "0", "no"}


# ---------------------------------------------------------------------------
# Endpoints
# ---------------------------------------------------------------------------


@router.post(
    "/register",
    response_model=TokenResponse,
    status_code=status.HTTP_201_CREATED,
    dependencies=[Depends(limit_register)],
)
def register(
    payload: RegisterRequest,
    db: OrmSession = Depends(get_db),
) -> TokenResponse:
    """Create a new user account and return an access token.

    Roles. Without configuration the first user signed up gets ``admin`` and all
    later ones ``analyst``: a bootstrap so the deploy operator can self-serve.
    On a public instance that means whoever registers first becomes admin, so
    ``SYMBA_ADMIN_EMAIL`` pins the admin to one address (only that email is admin,
    whenever it registers).

    Registration. Open by default. ``SYMBA_REGISTRATION_OPEN=false`` closes it: only
    ``SYMBA_ADMIN_EMAIL`` can still register (to create the admin account), or, when
    that is not set, the very first user (the old bootstrap).

    Terms. ``accept_terms`` must be true: the account stores when it accepted the privacy
    notice and the terms of use, and which version (``TERMS_VERSION``).
    """
    if not payload.accept_terms:
        raise HTTPException(status_code=400, detail=TERMS_NOT_ACCEPTED)
    email = payload.email.lower()
    admin_email = (os.environ.get("SYMBA_ADMIN_EMAIL") or "").strip().lower()
    no_users_yet = db.execute(select(User).limit(1)).first() is None
    if _registration_closed() and not (
        (admin_email and email == admin_email) or (not admin_email and no_users_yet)
    ):
        raise HTTPException(status_code=403, detail="Registration is closed")
    if _find_user_by_email(db, email) is not None:
        raise _already_registered(payload.email)

    is_admin = (email == admin_email) if admin_email else no_users_yet
    user = User(
        email=email,
        password_hash=hash_password(payload.password),
        role="admin" if is_admin else "analyst",
        terms_accepted_at=_now(),
        terms_version=TERMS_VERSION,
    )
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        # Two requests for the same address passed the check above at once: the unique index
        # lets one in and refuses the other, which is the same answer as a plain duplicate.
        db.rollback()
        raise _already_registered(payload.email) from None
    db.refresh(user)

    token = create_access_token(sub=user.id, email=user.email, role=user.role)
    return TokenResponse(access_token=token, user=_to_public(user))


@router.post("/login", response_model=TokenResponse, dependencies=[Depends(limit_login)])
def login(
    payload: LoginRequest,
    db: OrmSession = Depends(get_db),
) -> TokenResponse:
    user = db.execute(
        select(User).where(User.email == payload.email.lower())
    ).scalar_one_or_none()
    if user is None or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token(sub=user.id, email=user.email, role=user.role)
    return TokenResponse(access_token=token, user=_to_public(user))


@router.get("/me", response_model=UserPublic)
def get_me(current_user: User = Depends(get_current_user)) -> UserPublic:
    return _to_public(current_user)


@router.post("/accept-terms", response_model=UserPublic)
def accept_terms(
    current_user: User = Depends(get_current_user),
    db: OrmSession = Depends(get_db),
) -> UserPublic:
    """Record that the signed-in account accepts the privacy notice and terms now in force.

    For accounts created before the terms existed (``terms_version`` NULL) and for every
    account after ``TERMS_VERSION`` is raised.
    """
    current_user.terms_accepted_at = _now()
    current_user.terms_version = TERMS_VERSION
    db.commit()
    db.refresh(current_user)
    return _to_public(current_user)


# ---------------------------------------------------------------------------
# Account data: access / portability and erasure (GDPR arts. 15, 17, 20)
# ---------------------------------------------------------------------------


class DeleteAccountRequest(BaseModel):
    password: str = Field(..., min_length=1, max_length=128)


class AccountSummary(BaseModel):
    """What the account page counts: the cases this account owns, which is what the
    export contains and the deletion removes (the list of cases shows an admin every
    case, and everyone the cases saved without an owner)."""

    case_count: int
    shared_count: int


def _stored_json(text: str | None) -> Any:
    """A JSON text column back to a value; text that is not JSON stays as it is."""
    if text is None:
        return None
    try:
        return json.loads(text)
    except ValueError:
        return text


def _is_deployment_admin(user: User) -> bool:
    admin_email = (os.environ.get("SYMBA_ADMIN_EMAIL") or "").strip().lower()
    return bool(admin_email) and user.email.lower() == admin_email


@router.get("/me/summary", response_model=AccountSummary)
def get_my_summary(
    current_user: User = Depends(get_current_user),
    db: OrmSession = Depends(get_db),
) -> AccountSummary:
    owned = CaseRecord.owner_id == current_user.id
    total = db.execute(select(func.count()).select_from(CaseRecord).where(owned)).scalar_one()
    shared = db.execute(
        select(func.count()).select_from(CaseRecord).where(owned, CaseRecord.shared_at.is_not(None))
    ).scalar_one()
    return AccountSummary(case_count=total, shared_count=shared)


@router.get("/me/export")
def export_my_data(
    current_user: User = Depends(get_current_user),
    db: OrmSession = Depends(get_db),
) -> Response:
    """Everything the account holds, as one JSON file to download.

    The account (never the password hash; with when it accepted the terms of use and
    which version) and every case the user owns, with the
    stored case, its Data Collection File content, its scoring, the sharing state
    and the slug. Cases of other users, and cases saved without an owner, are not
    included, not even for an admin: the file is about this account.
    """
    records = (
        db.execute(
            select(CaseRecord)
            .where(CaseRecord.owner_id == current_user.id)
            .order_by(CaseRecord.created_at, CaseRecord.id)
        )
        .scalars()
        .all()
    )
    ids = [r.id for r in records]
    dcf_by_case = (
        {d.case_id: d for d in db.execute(select(CaseDcfData).where(CaseDcfData.case_id.in_(ids))).scalars()}
        if ids
        else {}
    )
    scoring_by_case = (
        {s.case_id: s for s in db.execute(select(CaseScoring).where(CaseScoring.case_id.in_(ids))).scalars()}
        if ids
        else {}
    )

    cases: list[dict[str, Any]] = []
    for rec in records:
        dcf = dcf_by_case.get(rec.id)
        scoring = scoring_by_case.get(rec.id)
        cases.append(
            {
                "id": rec.id,
                "name": rec.name,
                "slug": rec.slug,
                "ilcd_situation": rec.ilcd_situation,
                "created_at": rec.created_at,
                "updated_at": rec.updated_at,
                "shared": rec.shared_at is not None,
                "shared_at": rec.shared_at,
                "prepared_by": rec.prepared_by,
                "case_contact": rec.case_contact,
                "case": _stored_json(rec.case_json),
                "dcf_data": None
                if dcf is None
                else {
                    "schema_version": dcf.schema_version,
                    "created_at": dcf.created_at,
                    "updated_at": dcf.updated_at,
                    "data": _stored_json(dcf.data_json),
                },
                "scoring": None
                if scoring is None
                else {
                    "source": scoring.source,
                    "computed_at": scoring.computed_at,
                    "ingested_at": scoring.ingested_at,
                    "updated_at": scoring.updated_at,
                    "data": _stored_json(scoring.scoring_json),
                },
            }
        )

    now = datetime.now(UTC)
    payload = {
        "format": "symba-account-export",
        "format_version": 1,
        "exported_at": now,
        "account": {
            "id": current_user.id,
            "email": current_user.email,
            "role": current_user.role,
            "created_at": current_user.created_at,
            "terms_accepted_at": current_user.terms_accepted_at,
            "terms_version": current_user.terms_version,
        },
        "cases": cases,
    }
    body = json.dumps(jsonable_encoder(payload), ensure_ascii=False, indent=2)
    return Response(
        content=body,
        media_type="application/json",
        headers={
            "Content-Disposition": f'attachment; filename="symba-account-export-{now:%Y-%m-%d}.json"',
            "Cache-Control": "no-store",
        },
    )


@router.delete("/me", status_code=status.HTTP_204_NO_CONTENT)
def delete_my_account(
    payload: DeleteAccountRequest,
    current_user: User = Depends(get_current_user),
    db: OrmSession = Depends(get_db),
) -> Response:
    """Delete the account, its cases, their Data Collection File content and their
    scoring, in one transaction. Shared links stop working because the case is gone.

    The password is asked again (a token left on a shared browser is not enough).
    The deployment admin (``SYMBA_ADMIN_EMAIL``) cannot be deleted from here.
    Rows are not linked by foreign keys, so the dependent rows are deleted
    explicitly, by the ids of the user's cases.
    """
    if not verify_password(payload.password, current_user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    if _is_deployment_admin(current_user):
        raise HTTPException(
            status_code=409,
            detail="The deployment admin account cannot be deleted from the interface",
        )
    own_cases = select(CaseRecord.id).where(CaseRecord.owner_id == current_user.id)
    try:
        # dependent rows first: they are found through the user's cases
        db.execute(
            delete(CaseDcfData).where(CaseDcfData.case_id.in_(own_cases)).execution_options(synchronize_session=False)
        )
        db.execute(
            delete(CaseScoring).where(CaseScoring.case_id.in_(own_cases)).execution_options(synchronize_session=False)
        )
        db.execute(
            delete(CaseRecord)
            .where(CaseRecord.owner_id == current_user.id)
            .execution_options(synchronize_session=False)
        )
        db.delete(current_user)
        db.commit()
    except Exception:
        db.rollback()
        raise
    return Response(status_code=status.HTTP_204_NO_CONTENT)
