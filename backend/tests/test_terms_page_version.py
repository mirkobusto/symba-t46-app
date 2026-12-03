"""The version line of the Terms page names the version the backend asks accounts to accept.

``TERMS_VERSION`` (app/auth/terms.py) is the one source; the five locales carry it in
``terms.updated``. Raising the constant without the page, or the page without the
constant, would ask people to accept a text that does not say which version it is.
"""
from __future__ import annotations

import re
from pathlib import Path

import pytest

from app.auth import terms

_LOCALES = Path(__file__).resolve().parents[2] / "frontend" / "src" / "i18n" / "locales"


@pytest.mark.parametrize("lang", ["en", "it", "fr", "de", "es"])
def test_terms_page_version_line_matches_the_constant(lang):
    text = (_LOCALES / f"{lang}.ts").read_text(encoding="utf-8")
    block = text.split("\n  terms: {", 1)
    assert len(block) == 2, f"{lang}.ts has no terms block"
    updated = re.search(r'"updated":\s*"([^"]*)"', block[1])
    assert updated, f"{lang}.ts terms block has no version line"
    assert terms.TERMS_VERSION in updated.group(1)
