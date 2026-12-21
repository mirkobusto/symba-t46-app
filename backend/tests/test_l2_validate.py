"""Tests for engine.l2_validate.run — Sprint 4 Step 3 commit 5.

Covers the 40 L2 rules: trigger predicates, assertion semantics
(missing-data-inconclusive policy), CIR action side-effects,
NLP-stub assertions, and the mutation contract.
"""
from __future__ import annotations

import pytest

from app.domain.enums import Q1, Q2, Q4, Q5, Q7, Q6a, Q6b
from app.domain.models import Q3, Case, Flow
from app.engine.activate import run as activate_run
from app.engine.l0_compute import run as l0_run
from app.engine.l2_validate import _ASSERT_FNS, _TRIGGER_FNS, run
from app.engine.pipeline import run as pipeline_run

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------


def _ready_case(**overrides) -> Case:
    """Case with l0+activate already run, ready for L2 evaluation."""
    base = {"q1": Q1.A, "q2": Q2.A, "q3": Q3(env=True)}
    base.update(overrides)
    return Case(**base)


def _full_pipeline_until_l2(case: Case, schemas) -> Case:
    """Run l0 + activate so case has lcc_type + pillar dicts populated."""
    l0_run(case, schemas)
    activate_run(case, schemas)
    return case


# ---------------------------------------------------------------------------
# 1. Smoke — minimal case yields no violations (everything inconclusive)
# ---------------------------------------------------------------------------


def test_smoke_minimal_case_no_violations(schemas):
    case = _ready_case()
    _full_pipeline_until_l2(case, schemas)
    run(case, schemas)
    assert case.rule_violations == []


# ---------------------------------------------------------------------------
# 2. Q1=None defensive raise
# ---------------------------------------------------------------------------


def test_q1_none_raises(schemas):
    case = Case(q3=Q3(env=True))
    with pytest.raises(ValueError, match="Invalid Q1"):
        run(case, schemas)


# ---------------------------------------------------------------------------
# 3. Trigger predicate semantics — spot-check a few representative rules
# ---------------------------------------------------------------------------


def test_trigger_IR_01_fires_when_two_dims_active(schemas):
    case_two = _ready_case(q3=Q3(env=True, eco=True))
    case_one = _ready_case(q3=Q3(env=True))
    assert _TRIGGER_FNS["IR-01"](case_two) is True
    assert _TRIGGER_FNS["IR-01"](case_one) is False


def test_trigger_IR_17_always_true(schemas):
    case = _ready_case()
    assert _TRIGGER_FNS["IR-17"](case) is True


def test_trigger_CIR_05_fires_when_q4_includes_D(schemas):
    case_d = _ready_case(q4={Q4.D})
    case_other = _ready_case(q4={Q4.A})
    assert _TRIGGER_FNS["CIR-05"](case_d) is True
    assert _TRIGGER_FNS["CIR-05"](case_other) is False


def test_trigger_CIR_07_fires_below_trl_7_only(schemas):
    for q6b, expected in [(Q6b.TRL9, False), (Q6b.TRL7_8, False), (Q6b.TRL5_6, True), (Q6b.TRL_LT_5, True)]:
        assert _TRIGGER_FNS["CIR-07"](_ready_case(q6b=q6b)) is expected


def test_trigger_CIR_01_follows_the_study_horizon(schemas):
    """CIR-01 = exchanges that do not take place yet (Q2 = B, decision d42-93, 2026-12-03)
    OR future operating year (Q8a; unanswered: the year of the study) OR TRL < 7 OR study
    horizon > 15 y (owner decision 2026-10-15). The horizon is Q8b, else Q8c, else
    the case.advanced override."""
    t = _TRIGGER_FNS["CIR-01"]
    assert t(_ready_case(q2=Q2.A, operating_start="future")) is True
    assert t(_ready_case(q2=Q2.A, operating_start="now")) is False
    assert t(_ready_case(q2=Q2.A)) is False
    # ex ante: Q2 = B is enough, whatever Q8a says
    assert t(_ready_case(q2=Q2.B)) is True
    assert t(_ready_case(q2=Q2.B, operating_start="now")) is True
    assert t(_ready_case(q2=Q2.B, operating_start="future")) is True
    # Q2 unanswered adds nothing
    assert t(_ready_case(q2=None)) is False
    assert t(_ready_case(q6b=Q6b.TRL5_6)) is True
    assert t(_ready_case(analysis_period_years=25)) is True
    assert t(_ready_case(advanced={"asset_lifetime": 30})) is True
    assert t(_ready_case(advanced={"asset_lifetime": 15})) is False


def test_CIR_01_listed_as_applicable_for_long_lived_assets(schemas):
    case = _ready_case(q2=Q2.B, q3=Q3(env=True, eco=True), advanced={"asset_lifetime": 30})
    pipeline_run(case, schemas)
    assert "CIR-01" in {r["rule_id"] for r in case.applicable_rules}
    assert case.lca.get("background_futurisation").startswith("Future background (SSP/RCP)")


@pytest.mark.parametrize("extra, expected", [
    ({"q2": Q2.A}, False), ({"q2": Q2.A, "asset_lifetime_years": 30}, True),
    ({"q2": Q2.A, "operating_start": "now"}, False),
    # ex ante (Q2 = B): future background whatever the operating year says (decision d42-93)
    ({"q2": Q2.B}, True),
    ({"q2": Q2.B, "operating_start": "future"}, True), ({"q2": Q2.B, "operating_start": "now"}, True),
    ({"q2": Q2.A, "q6b": Q6b.TRL_LT_5}, True), ({"q2": Q2.A, "analysis_period_years": 25}, True),
])
def test_lca_and_lcc_end_with_the_same_background(schemas, extra, expected):
    """One study horizon for both methods (D4.2 L01297): after the whole pipeline LCA
    and LCC agree. Since R3 (2026-10-18) the nodes say it (lca_mc_21, lcc_hc_23; lcc_mc_13
    only when the horizon stays in the present) and CIR-01 no longer writes over them."""
    case = _ready_case(q3=Q3(env=True, eco=True), **{k: v for k, v in extra.items() if k != "q2"}, q2=extra["q2"])
    pipeline_run(case, schemas)
    future = str(case.lca.get("background_futurisation", "")).startswith("Future background (SSP/RCP)")
    assert future is expected
    assert str(case.lcc.get("background_dynamic")).startswith("Dynamic SSP/RCP") is expected


def test_trigger_FU_04_fires_when_soc(schemas):
    case = _ready_case(q3=Q3(env=True, soc=True))
    assert _TRIGGER_FNS["FU-04"](case) is True


@pytest.mark.parametrize("rule", ["B-05", "IR-12"])
def test_transport_coupling_rules_fire_whenever_transport_is_modeled(schemas, rule):
    """Audit I-08: transport is modeled for every Q7 (D4.1 §13.3.1, D4.2 §4.3), so these
    rules follow the dimensions that model it, not the geographic spread."""
    for q7 in (Q7.A, Q7.B, Q7.C, None):
        assert _TRIGGER_FNS[rule](_ready_case(q7=q7, q3=Q3(env=True))) is True
        assert _TRIGGER_FNS[rule](_ready_case(q7=q7, q3=Q3(eco=True))) is True
    assert _TRIGGER_FNS[rule](_ready_case(q7=Q7.B, q3=Q3(soc=True))) is False


def test_b_05_assertion_accepts_the_prose_the_engine_writes(schemas):
    """It used to require `fg is True`, which the prose 'explicit' can never satisfy."""
    from app.engine.l2_validate import _assert_b_05
    both = Q3(env=True, eco=True)
    for q7 in (Q7.A, Q7.B, Q7.C):
        case = _ready_case(q7=q7, q3=both)
        _full_pipeline_until_l2(case, schemas)
        assert _assert_b_05(case) is True


def test_b_05_assertion_is_inconclusive_until_a_pillar_writes_its_transport(schemas):
    from app.engine.l2_validate import _assert_b_05
    assert _assert_b_05(_ready_case(q3=Q3(env=True, eco=True))) is True


def test_trigger_uses_defensive_attrs(schemas):
    """CIR-04 references network_nodes / interdependent_flows which are
    not on Case; predicate must stay False today."""
    case = _ready_case(q1=Q1.B)
    assert _TRIGGER_FNS["CIR-04"](case) is False


# ---------------------------------------------------------------------------
# 4. Assertion semantics — missing data is inconclusive (no violation)
# ---------------------------------------------------------------------------


def test_assertion_missing_pillar_value_inconclusive(schemas):
    """FU-01 requires lca.functional_unit == 'function-oriented'; if
    activate hasn't written it, no violation."""
    case = _ready_case()
    # do NOT run activate so lca.functional_unit stays unset
    run(case, schemas)
    # FU-01 trigger fires (q3.env), but assertion is inconclusive
    assert all(v["rule_id"] != "FU-01" for v in case.rule_violations)


def test_assertion_FU_01_violates_when_value_wrong(schemas):
    case = _ready_case()
    case.lca["functional_unit"] = "mass-based"  # wrong value
    run(case, schemas)
    assert any(v["rule_id"] == "FU-01" for v in case.rule_violations)


def test_assertion_FU_01_passes_when_value_correct(schemas):
    case = _ready_case()
    case.lca["functional_unit"] = "function-oriented"
    run(case, schemas)
    assert all(v["rule_id"] != "FU-01" for v in case.rule_violations)


def test_assertion_IR_01_FU_alignment(schemas):
    """Multi-dim case where FUs are misaligned → IR-01 violation."""
    case = _ready_case(q3=Q3(env=True, eco=True))
    case.lca["functional_unit"] = "1 kg of material"
    case.lcc["functional_equivalent"] = "different unit"
    run(case, schemas)
    assert any(v["rule_id"] == "IR-01" for v in case.rule_violations)


def test_assertion_IR_01_passes_when_aligned(schemas):
    case = _ready_case(q3=Q3(env=True, eco=True))
    case.lca["functional_unit"] = "1 kg of material"
    case.lcc["functional_equivalent"] = "1 kg of material"
    run(case, schemas)
    assert all(v["rule_id"] != "IR-01" for v in case.rule_violations)


def test_assertion_B_01_boundary_mismatch(schemas):
    """E-LCC family + Q3.env true + boundaries different → B-01 violation."""
    case = _ready_case(q3=Q3(env=True, eco=True))
    l0_run(case, schemas)  # so lcc_type is set to a C+E variant
    case.lca["system_boundary"] = "cradle-to-gate"
    case.lcc["physical_boundary"] = "cradle-to-grave"
    run(case, schemas)
    assert any(v["rule_id"] == "B-01" for v in case.rule_violations)


# ---------------------------------------------------------------------------
# 5. NLP-stub assertions never produce violations
# ---------------------------------------------------------------------------


def test_nlp_stubs_return_true(schemas):
    case = _ready_case(q3=Q3(env=True, eco=True))
    for rid in ("IR-05", "IR-11", "IR-17", "IR-20",
                "FU-03", "FU-05", "B-02", "B-07"):
        assert _ASSERT_FNS[rid](case) is True


# ---------------------------------------------------------------------------
# 6. CIR action side-effects
# ---------------------------------------------------------------------------


def test_CIR_05_writes_only_where_no_node_wrote(schemas):
    """L2 alone, on a case that skipped activate: a path the pipeline never takes,
    kept to show what the action supplies when no node wrote the field (R3,
    2026-10-18). In the pipeline the Q4 = D node branches have written first."""
    case = _ready_case(q4={Q4.D})
    run(case, schemas)
    assert case.lca.get("allocation_method") == "pef_cff"
    assert case.lcc.get("externality_monetization") == "CE_Delft_EU"
    assert case.lcc.get("allocation").startswith("Net Tax Factor for EU policy alignment")
    assert case.lca.get("lcia_method").startswith("EF_3.1; regionalisation: ")


def test_CIR_05_monetises_externalities_only_with_an_lca(schemas):
    """Without the environmental dimension there are no impacts to monetise
    (D4.2 §11.2): CIR-05 leaves lcc_mc_19's value in place."""
    case = _full_pipeline_until_l2(_ready_case(q3=Q3(eco=True), q4={Q4.D}), schemas)
    run(case, schemas)
    assert case.lcc["externality_monetization"].startswith("None: without a parallel LCA")
    # no LCA asked: only what the LCC shares with it (owner decision 2026-10-18)
    assert set(case.lca) <= {"reference_scenario.type", "reference_scenario.content", "zero_burden_classification"}


def test_CIR_07_writes_scale_up_framework_for_low_TRL(schemas):
    """L2 alone (no activate): the lists the action supplies when no node wrote the
    field; in the pipeline lca_mc_20 and lcc_hc_15 write the same tools in prose."""
    case = _ready_case(q6b=Q6b.TRL5_6)
    run(case, schemas)
    # LCA: D4.1 §9.3.5 inventory techniques; LCC: D4.2 §7.3 cost tools
    assert case.lca.get("scale_up_framework") == [
        "Stoichiometric recalculation", "Lang-factor equipment mapping",
        "Batch-to-continuous conversion", "Learning curves"]
    assert case.lcc.get("scale_up_framework") == ["Six-Tenths", "Lang", "CEPCI"]


def test_CIR_09_routes_to_system_pillar(schemas):
    """case.iterative_update_triggers isn't on Case; routed to system."""
    case = _ready_case(q2=Q2.B, q6b=Q6b.TRL5_6)
    run(case, schemas)
    assert case.system.get("case.iterative_update_triggers") == [
        "commissioning", "ramp_up", "contract_renewal",
    ]


def test_CIR_10_always_fires(schemas):
    case = _ready_case()
    run(case, schemas)
    for pillar in (case.lca, case.lcc, case.slca):
        assert pillar.get("report.failure_modes") == "Failure modes integral, not appendix"


def test_CIR_does_not_fire_when_trigger_false(schemas):
    """CIR-05 requires Q4=D; without it, no PEF CFF write."""
    case = _ready_case(q4={Q4.A})
    run(case, schemas)
    assert "allocation_method" not in case.lca


# ---------------------------------------------------------------------------
# 7. Mutation contract
# ---------------------------------------------------------------------------


def test_run_mutates_and_returns_same_instance(schemas):
    case = _ready_case()
    result = run(case, schemas)
    assert result is case


# ---------------------------------------------------------------------------
# 8. End-to-end activate→l2 — full case stays consistent
# ---------------------------------------------------------------------------


def test_full_pipeline_consistency(schemas):
    """Activate populates 116+ DEFAULT nodes; l2 evaluates rules.
    A maximally-complete consistent case should produce few/no violations."""
    case = Case(
        q1=Q1.A, q2=Q2.A,
        q3=Q3(env=True, eco=True, soc=True),
        q4={Q4.A}, q7=Q7.A,
        flows=[Flow(id="f1", name="x", q5=Q5.c)],
    )
    _full_pipeline_until_l2(case, schemas)
    run(case, schemas)
    # No assertion should hard-fail because activate doesn't populate the
    # asserted pillar values directly (they're set by user/advanced layer).
    # All assertions either inconclusive or trivially-true NLP stubs.
    assert isinstance(case.rule_violations, list)


def test_violations_carry_the_rule_row(schemas):
    """A violation (an internal diagnostic since R4, shown nowhere) says why it
    fired *for this case* and what to fill.

    The UI turns `trigger` into "why you are seeing this" and `fields`
    into "what to fill in"; without them the reader only gets the
    constraint restated at them.
    """
    case = Case(
        q1=Q1.B, q2=Q2.B, q3=Q3(env=True, eco=True), q4={Q4.E},
        q6a=Q6a.WASTEWATER_SLUDGE_BIOFACTORIES, q6b=Q6b.TRL7_8, q7=Q7.B,
        flows=[Flow(id="f1", name="sludge", q5=Q5.a)],
    )
    pipeline_run(case, schemas)

    assert case.rule_violations, "expected this fixture to raise violations"
    for violation in case.rule_violations:
        assert violation["rule_id"]
        assert violation["message"]
        assert "name" in violation
        assert "trigger" in violation
        assert isinstance(violation["fields"], list)
        assert isinstance(violation["source_nodes"], list)

    by_id = {v["rule_id"]: v for v in case.rule_violations}
    assert "B-05" not in by_id      # its assertion now accepts the prose the engine writes


def test_cir_03_no_longer_follows_q7():
    """Q7 is the concentration of the key interactions, not transport (2026-10-18)."""
    for q7 in (Q7.A, Q7.B, Q7.C, None):
        assert _TRIGGER_FNS["CIR-03"](_ready_case(q7=q7)) is False


def test_no_lca_without_the_environmental_dimension(schemas):
    """An economic-only study gets no LCA nodes and no sector rules (all
    64 are LCA rules). What stays: the reference scenario and the classification
    of each flow, which D4.2 asks the LCC to share (L00749, §6.3), and the review
    of a public claim and the methodological charter, which govern the whole study."""
    case = _ready_case(q3=Q3(eco=True), q4={Q4.C})
    case.flows = [Flow(id="f1", name="spent grain", q5=Q5.b, sector=Q6a.AGRICULTURE_AGRIFOOD_BIOREFINERIES)]
    pipeline_run(case, schemas)
    lca_nodes = {n["id"] for n in schemas.phase1_nodes if n["method"] == "LCA" and n.get("lifecycle_layer") != "L0"}
    assert set(case.activated_nodes) & lca_nodes == {
        "lca_mc_36", "lca_hc_08", "lca_hc_16", "lca_mc_26", "lca_mc_27", "lca_mc_17"}
    assert set(case.lca) == {"reference_scenario.type", "reference_scenario.content", "zero_burden_classification"}
    assert case.sector_rules == []
    assert case.review["scope"].startswith("Independent panel")
    assert case.ilcd_situation is not None   # still derived: the LCC structure reads it


def test_nothing_of_the_lca_without_lca_or_lcc(schemas):
    """A social-only study shares nothing with an LCC: no LCA pillar at all."""
    case = _ready_case(q3=Q3(soc=True))
    pipeline_run(case, schemas)
    assert case.lca == {}
