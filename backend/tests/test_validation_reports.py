"""Tests for scripts/generate_validation_reports.py — Sprint 4 Step 5.

Smoke tests that exercise the report generator end-to-end into a tmp
directory: each of the 13 fixtures produces a non-empty .docx whose
internal structure includes the canonical Section 1-8 headings.
"""
from __future__ import annotations

import sys
from pathlib import Path

import pytest

# Make scripts/ importable so the test can call main()
SCRIPTS_DIR = Path(__file__).resolve().parent.parent / "scripts"
sys.path.insert(0, str(SCRIPTS_DIR))

# python-docx is an optional dep at the dev level; skip the whole module
# if it isn't available (e.g. in a stripped-down CI image).
docx = pytest.importorskip("docx")

from generate_validation_reports import PAPERS, main  # noqa: E402


def test_generates_one_docx_per_paper(tmp_path: Path):
    written = main(out_dir=tmp_path)
    assert len(written) == len(PAPERS)
    assert len(written) == 13
    # Every file exists and has non-zero size
    for p in written:
        assert p.exists()
        assert p.stat().st_size > 1000  # docx zip overhead alone exceeds this
    # Filenames follow T46_VR_<short_ref>.docx
    names = {p.name for p in written}
    expected = {f"T46_VR_{paper['short_ref']}.docx" for paper in PAPERS}
    assert names == expected


def test_first_report_has_canonical_section_headings(tmp_path: Path):
    """Verify Section 1-8 headings exist in the first generated report."""
    written = main(out_dir=tmp_path)
    doc = docx.Document(str(written[0]))
    paragraph_texts = [p.text for p in doc.paragraphs]
    # Canonical section headings (per WorkingDoc §6)
    expected_starts = (
        "1. Bibliographic",
        "2. Case study",
        "3. Methodological configuration adopted",
        "4. Compilation of the seven",
        "5. Methodological configuration derived",
        "6. Comparison",
        "7. Validation verdict",
        "8. Appendix",
    )
    for prefix in expected_starts:
        assert any(t.startswith(prefix) for t in paragraph_texts), (
            f"Missing section heading starting with {prefix!r} in "
            f"{written[0].name}; have: {[t for t in paragraph_texts if t]}"
        )


def test_reports_no_longer_name_a_pathway(tmp_path: Path):
    """The IS-01..IS-05 pathways were removed on 2026-10-18; Section 5
    opens with the ILCD situation."""
    written = main(out_dir=tmp_path)
    kerdlap = next(p for p in written if "Kerdlap" in p.name)
    doc = docx.Document(str(kerdlap))
    full_text = "\n".join(p.text for p in doc.paragraphs)
    assert "ILCD Situation A" in full_text
    assert "IS-04" not in full_text and "Pathway" not in full_text

def test_paulu_q4_multiselect_reflected(tmp_path: Path):
    """Paulu has Q4=D+E (multi-select); both letters appear in
    Section 4."""
    written = main(out_dir=tmp_path)
    paulu = next(p for p in written if "Paulu" in p.name)
    doc = docx.Document(str(paulu))
    full_text = "\n".join(p.text for p in doc.paragraphs)
    # The Q4 line should list both D and E (sorted)
    assert "D, E" in full_text


def _docx_text(case) -> str:
    from io import BytesIO

    from docx import Document

    from app.engine.pipeline import run
    from app.services.reports import generate_case_report_bytes

    run(case)
    return "\n".join(p.text for p in Document(BytesIO(generate_case_report_bytes(case))).paragraphs)


def test_report_lists_q8_q9_q10_and_the_notes():
    from app.domain.enums import Q1, Q2, DecisionContext
    from app.domain.models import Q3, Case

    base = dict(q1=Q1.E, q2=Q2.A, q3=Q3(env=True, eco=True))
    plain = _docx_text(Case(**base))
    # unanswered questions are listed as such, not left out (UX round 2026-11-08, P7-07)
    assert "Q8b analysis period (years): (not answered)" in plain
    assert "Q9 decision and scale: (not answered)" in plain
    assert "Q10 public objective: (not answered)" in plain
    # unanswered Q9 / Q10 are read off Q1, and the notes say so (2026-10-18)
    assert "Notes on the answers" in plain and "Q9 is not answered" in plain

    answered = _docx_text(Case(**base, operating_start="future", operating_start_year=2030,
                               analysis_period_years=25, asset_lifetime_years=20,
                               decision_context=DecisionContext.STRUCTURAL, policy_objective=True))
    assert "Q8a operating year: A future year (2030)" in answered
    assert "Q8b analysis period (years): 25" in answered
    assert "Q8c asset lifetime (years): 20" in answered
    # the answer in words: the raw value "none" read as an unanswered question
    assert "Q9 decision and scale: It supports a choice that changes how much a market" in answered
    assert "Q10 public objective: yes" in answered
    assert "Notes on the answers" in answered       # Q1=E with a structural decision is noted
    assert "ILCD Situation B" in answered


def test_cir01_why_names_the_q8_answer_that_triggered_it():
    """CIR-01 is triggered by words ("asset lifetime > 15y"); the why-line
    cited only "Q6b = TRL9" until 2026-11-02, a false cause."""
    from app.domain.enums import Q1, Q2, DecisionContext, Q6b
    from app.domain.models import Q3, Case
    from app.services.narrative import answers_in

    kase = Case(q1=Q1.B, q2=Q2.A, q3=Q3(env=True, eco=True), q6b=Q6b.TRL9,
                operating_start="now", asset_lifetime_years=30,
                decision_context=DecisionContext.NONE)
    trigger = "operating start in a future year OR Q6b < TRL7 OR analysis period or asset lifetime > 15y"
    # since 2026-11-03 (B7) only the answer that fires the disjunction is cited
    assert answers_in(trigger, kase) == [("Q8c", "30 y")]


def test_cir01_why_cites_q2_only_when_the_exchanges_do_not_take_place_yet(schemas):
    """Decision d42-93 (2026-12-03): CIR-01 also fires on Q2 = B. The trigger text now
    names Q2, and the disjunction cites only what fires it: Q2 = B yes, Q2 = A never
    (without a 'Q2' branch in _horizon_fires the fallback would cite "Q2 = A")."""
    from app.domain.enums import Q1, Q2, DecisionContext, Q6b
    from app.domain.models import Q3, Case
    from app.services.narrative import answers_in

    trigger = schemas.rules_by_id["CIR-01"]["trigger_condition_raw"]
    assert "Q2 = B" in trigger
    ex_post = Case(q1=Q1.B, q2=Q2.A, q3=Q3(env=True, eco=True), q6b=Q6b.TRL9,
                   operating_start="now", asset_lifetime_years=30,
                   decision_context=DecisionContext.NONE)
    assert answers_in(trigger, ex_post) == [("Q8c", "30 y")]
    ex_ante = ex_post.model_copy(update={"q2": Q2.B, "asset_lifetime_years": 10})
    assert answers_in(trigger, ex_ante) == [("Q2", "B")]
    both = ex_post.model_copy(update={"q2": Q2.B})
    assert answers_in(trigger, both) == [("Q2", "B"), ("Q8c", "30 y")]
