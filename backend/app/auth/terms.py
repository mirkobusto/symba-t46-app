"""Version of the terms of use and privacy notice an account has to accept.

One place for the constant. Raising it asks every account to accept again: the
frontend shows the blocking notice to a user whose ``terms_version`` differs
(``terms_current`` in ``UserPublic``). The version line of the Terms page
(``terms.updated`` in the five locales) carries the same string; a test keeps
them equal.
"""
from __future__ import annotations

TERMS_VERSION = "2026-12-03"


def terms_are_current(accepted_version: str | None) -> bool:
    """Whether the version an account accepted is the one in force now."""
    return accepted_version == TERMS_VERSION
