"""Every "Lnnnnn" line citation points at the right line of the deliverable text.

Two sets of texts live outside the repository (the repository is public, the
deliverables are not):

* the sector rules of sector_overlays.json (D4.1 §19-§25, the former Part 2) and
  the D4.1 lines their notes cite are line numbers of the SUBMITTED D4.1,
  `SYMBA_D4.1_LCA_Guidelines_clean.txt` (deliverables/D4.6/sources). Since the
  alignment of 2026-12-03 their `verbatim` quotes are the submitted wording and
  their `source` is the section of the submitted D4.1;
* the quoted "Lnnnnn ('…')" citations in the extraction notes of the nodes are
  line numbers of the FINAL v2 Markdown texts (finalv2_work/testo), which the
  nodes were written on (UX round 6, P6-02).

Each test skips when its texts are not on the machine (CI). Point
SYMBA_SUBMITTED_TEXTS at the folder with the submitted `.txt` files and
SYMBA_DELIVERABLE_TEXTS at the FINAL v2 folder when they are elsewhere.
"""
from __future__ import annotations

import json
import os
import re
import unicodedata
from functools import cache
from pathlib import Path

import pytest

BACKEND = Path(__file__).resolve().parents[1]
REPO = BACKEND.parent
OVERLAYS = BACKEND / "app" / "schemas" / "sector_overlays.json"
NODES = BACKEND / "app" / "schemas" / "phase1_nodes.json"
SECTOR_TERMS = REPO / "frontend" / "src" / "i18n" / "sectorTerms.json"

FILES = {
    "P1": "D4.1_Part1_LCA_Guidelines_FINAL_v2.md",
    "P2": "D4.1_Part2_Sector_Specific_FINAL_V2.md",
    "D42": "D4.2_LCC_Guidelines_FINAL_v2.md",
}
SUBMITTED_D41 = "SYMBA_D4.1_LCA_Guidelines_clean.txt"


def _texts_dir() -> Path | None:
    if os.environ.get("SYMBA_DELIVERABLE_TEXTS"):
        candidates = [Path(os.environ["SYMBA_DELIVERABLE_TEXTS"])]
    else:
        # the repository sits next to finalv2_work in Symba_VCS (also from a worktree)
        candidates = [parent / "finalv2_work" / "testo" for parent in REPO.parents]
    for c in candidates:
        if all((c / f).is_file() for f in FILES.values()):
            return c
    return None


def _submitted_dir() -> Path | None:
    if os.environ.get("SYMBA_SUBMITTED_TEXTS"):
        candidates = [Path(os.environ["SYMBA_SUBMITTED_TEXTS"])]
    else:
        candidates = [REPO / "deliverables" / "D4.6" / "sources"]
        for parent in REPO.parents:
            candidates += [parent / "deliverables" / "D4.6" / "sources",
                           parent / "symba-t46-app" / "deliverables" / "D4.6" / "sources"]
    for c in candidates:
        if (c / SUBMITTED_D41).is_file():
            return c
    return None


TEXTS = _texts_dir()
SUBMITTED = _submitted_dir()
needs_final_v2 = pytest.mark.skipif(TEXTS is None, reason="FINAL v2 deliverable texts not available")
needs_submitted = pytest.mark.skipif(SUBMITTED is None, reason="submitted D4.1 text not available")


def _norm(s: str) -> str:
    """Compare on letters and digits only: the Markdown escapes quotes, marks
    emphasis with asterisks and writes dashes as '---'."""
    s = unicodedata.normalize("NFKC", s).replace("\\", "")
    s = re.sub(r"\[([^\]]*)\]\{[^}]*\}", r"\1", s)
    s = re.sub(r"[^a-z0-9]+", " ", s.lower())
    return s.strip()


@cache
def _lines(doc: str) -> tuple[str, ...]:
    assert TEXTS is not None
    return tuple(_norm(row) for row in (TEXTS / FILES[doc]).read_text(encoding="utf-8").split("\n"))


def _line(doc: str, n: int) -> str:
    lines = _lines(doc)
    return lines[n - 1] if 0 < n <= len(lines) else ""


@cache
def _raw_submitted() -> tuple[str, ...]:
    assert SUBMITTED is not None
    return tuple((SUBMITTED / SUBMITTED_D41).read_text(encoding="utf-8").split("\n"))


@cache
def _submitted() -> tuple[str, ...]:
    return tuple(_norm(row) for row in _raw_submitted())


def _sub_line(n: int) -> str:
    lines = _submitted()
    return lines[n - 1] if 0 < n <= len(lines) else ""


_HEADING = re.compile(r"^(\d+(?:\.\d+)*)\s+\S")


def _section_at(n: int) -> str | None:
    """Number of the sector-chapter heading (§19-§25) that holds line n of the submitted D4.1."""
    raw = _raw_submitted()
    for i in range(min(n, len(raw)) - 1, 1130, -1):
        m = _HEADING.match(raw[i])
        if m and len(raw[i]) < 200 and m.group(1).split(".")[0] in {"19", "20", "21", "22", "23", "24", "25"}:
            return m.group(1)
    return None


def _numbers(s: str | None) -> list[int]:
    return [int(x) for x in re.findall(r"L0*(\d+)", s or "")]


# Lines of the submitted D4.1 cited by a rule beside the line of its verbatim quote:
# the §25 introduction and the "Dominant Impact Categories" line of each sector (§25.1-§25.5).
SECTOR_ANCHORS = {
    1359: "practitioners shall tailor their lcia to capture the specific burden shifting",
    1361: "dominant impact categories global warming potential gwp eutrophication terrestrial",
    1365: "dominant impact categories climate change gwp abiotic resource depletion",
    1371: "dominant impact categories global warming potential eutrophication freshwater marine",
    1375: "dominant impact categories climate change gwp water use scarcity",
    1381: "dominant impact categories global warming potential human toxicity terrestrial",
}
# §25.k -> its "Dominant Impact Categories" line
DOMINANT_LINE = {"25.1": 1361, "25.2": 1365, "25.3": 1371, "25.4": 1375, "25.5": 1381}

# Lines of the general chapters of the submitted D4.1 cited by the notes of the sector
# rules (and their translations).
GENERAL_ANCHORS = {
    618: "a quality correction factor q must be applied to the substitution",
    684: "step 4 zero burden boundary",
    786: "the four categories below should be reported",
    791: "should appear in the interpretation as an explicit known blind spot",
    828: "for situation b macro level use a marginal technology mix",
}


def _items():
    data = json.loads(OVERLAYS.read_text(encoding="utf-8"))
    for chapter, overlay in data["overlays"].items():
        for item in overlay["rules"] + overlay["configurations"]:
            yield chapter, item


@needs_submitted
def test_each_rule_and_configuration_cites_the_line_of_its_quote():
    wrong = []
    for chapter, item in _items():
        quote = _norm(item["verbatim"])
        if not any(quote in _sub_line(n) for n in _numbers(item["lines"])):
            wrong.append(f"{chapter}/{item['id']} {item['lines']}")
    assert not wrong, f"verbatim quote not on any cited line of the submitted D4.1: {wrong}"


@needs_submitted
def test_every_cited_line_holds_a_quote_or_an_anchor():
    """A rule citing several lines quotes only one: the others hold the quote of
    another rule (the census row it shares) or an anchor of SECTOR_ANCHORS."""
    quotes = [_norm(item["verbatim"]) for _chapter, item in _items()]
    wrong = []
    for chapter, item in _items():
        for n in _numbers(item["lines"]):
            text = _sub_line(n)
            if any(q in text for q in quotes):
                continue
            anchor = SECTOR_ANCHORS.get(n)
            if anchor is None or anchor not in text:
                wrong.append(f"{chapter}/{item['id']} L{n:05d}")
    assert not wrong, f"lines without their quote or a matching anchor: {wrong}"


@needs_submitted
def test_the_source_section_is_the_section_that_holds_the_quote():
    """`source` is "D4.1 §20.3.3" or "D4.1 §20.3.6; §25.1": the first section holds the
    quote, the second the "Dominant Impact Categories" line of the sector."""
    wrong = []
    for _chapter, item in _items():
        m = re.fullmatch(r"D4\.1 §(\d+(?:\.\d+)*)(?:; §(25\.\d))?", item["source"])
        if not m:
            wrong.append(f"{item['id']}: {item['source']!r}")
            continue
        quote = _norm(item["verbatim"])
        quote_lines = [n for n in _numbers(item["lines"]) if quote in _sub_line(n)]
        if not quote_lines or _section_at(quote_lines[0]) != m.group(1):
            wrong.append(f"{item['id']}: {item['source']} but the quote is in §{_section_at(quote_lines[0]) if quote_lines else '?'}")
        if m.group(2) and DOMINANT_LINE[m.group(2)] not in _numbers(item["lines"]):
            wrong.append(f"{item['id']}: {item['source']} without the line of §{m.group(2)}")
    assert not wrong, f"sources that do not match the submitted D4.1: {wrong}"


@needs_submitted
def test_general_chapter_lines_in_the_notes_of_the_sector_rules():
    cited = set()
    for _chapter, item in _items():
        cited |= set(_numbers(item.get("note")))
    terms = json.loads(SECTOR_TERMS.read_text(encoding="utf-8"))
    for lang in ("en", "it", "fr", "de", "es"):
        for text in terms[lang]["notes"].values():
            cited |= set(_numbers(text))
    unknown = sorted(cited - set(GENERAL_ANCHORS))
    assert not unknown, f"add an anchor to GENERAL_ANCHORS for {unknown}"
    wrong = [n for n in sorted(cited) if GENERAL_ANCHORS[n] not in _sub_line(n)]
    assert not wrong, f"lines of the general chapters that no longer hold their anchor: {wrong}"


# "Lnnnnn ('quote')" in the extraction notes of the nodes: the quote is on that
# line or within two lines of it, in one of the three FINAL v2 texts. Three quotes
# are not taken from the line they follow (a list heading, a paraphrase, T4.6 wording).
_NOT_FROM_THE_CITED_LINE = {
    "fallback defaults, not prescriptive values",
    "whether the network requires new dedicated shared assets",
    "that the partner is the critical node of a bilateral",
}


@needs_final_v2
def test_quoted_node_citations_point_at_their_quote():
    text = NODES.read_text(encoding="utf-8")
    checked, wrong = 0, []
    for m in re.finditer(r"L0(\d{4})(?:-L0\d{4})? \('([^']{12,})'", text):
        n, quote = int(m.group(1)), m.group(2)
        if any(quote.startswith(q) for q in _NOT_FROM_THE_CITED_LINE):
            continue
        head = _norm(quote.split("...")[0])[:45]
        near = range(max(1, n - 2), n + 3)
        if not any(head in _line(doc, k) for doc in FILES for k in near):
            wrong.append(f"L{n:05d} '{quote[:50]}'")
        checked += 1
    assert checked > 40
    assert not wrong, f"quoted citations not found at their line: {wrong}"
