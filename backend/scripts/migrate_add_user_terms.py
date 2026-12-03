"""One-shot SQLite migration: add users.terms_accepted_at and users.terms_version.

An account records when it accepted the privacy notice and the terms of use, and
which version (app.auth.terms.TERMS_VERSION). Accounts that exist already are NOT
backfilled: both columns stay NULL, which means "not accepted", and the app asks
each of them to accept at the next visit.

``Base.metadata.create_all`` does not add columns to a table that exists, so this
runs on a deployed database before the first request of the new version.
Dry run by default; ``--apply`` writes. Idempotent: a column already present is
skipped, so it can run again.

Usage:
    cd backend && PYTHONPATH=. python scripts/migrate_add_user_terms.py            # dry run
    cd backend && PYTHONPATH=. python scripts/migrate_add_user_terms.py --apply
    # the database is read from DATABASE_URL / SYMBA_DB_URL, as the app does
"""
from __future__ import annotations

import argparse
import os
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from sqlalchemy import create_engine, inspect, text  # noqa: E402

COLUMNS = {
    "terms_accepted_at": "DATETIME",
    "terms_version": "VARCHAR(32)",
}


def migrate(url: str, apply: bool) -> list[str]:
    """Add the missing columns (or only report them without ``apply``).

    Returns the names of the columns that were missing.
    """
    eng = create_engine(url, future=True)
    try:
        insp = inspect(eng)
        if "users" not in insp.get_table_names():
            print("  · no users table yet: the app creates it with the new columns")
            return []
        existing = {c["name"] for c in insp.get_columns("users")}
        missing = [name for name in COLUMNS if name not in existing]
        for name in COLUMNS:
            if name in existing:
                print(f"  · column users.{name} already present")
        for name in missing:
            if apply:
                print(f"  · adding column users.{name} …")
                with eng.begin() as conn:
                    conn.execute(text(f"ALTER TABLE users ADD COLUMN {name} {COLUMNS[name]}"))
            else:
                print(f"  · would add column users.{name} ({COLUMNS[name]})")
        return missing
    finally:
        eng.dispose()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--apply", action="store_true", help="write the change (default: dry run)")
    args = parser.parse_args()
    url = os.environ.get("DATABASE_URL") or os.environ.get("SYMBA_DB_URL") or "sqlite:///data/app.db"
    print(f"→ database: {url}" + ("" if args.apply else "  (dry run: add --apply to write)"))
    missing = migrate(url, args.apply)
    if not missing:
        print("done: nothing to change")
    elif args.apply:
        print("done: existing accounts stay without an acceptance until they accept the terms")
    else:
        print(f"dry run: {len(missing)} column(s) would be added; run again with --apply")


if __name__ == "__main__":
    main()
