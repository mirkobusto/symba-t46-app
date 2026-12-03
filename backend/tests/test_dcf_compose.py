"""Tests for app.engine.dcf_compose.

Compose pipeline for the 13 paper fixtures, then assert:
- expected sections / active flags / field counts
- mandates_by_category present for relevant categories
- network_render_spec passes through
"""
from __future__ import annotations

import json
from pathlib import Path

import pytest

from app.domain.enums import (
    Q1,
    Q2,
    Q4,
    Q5,
    Q7,
    LccType,
    Q6a,
    Q6b,
    SlcaActivationState,
)
from app.domain.models import Q3, Case, Flow
from app.engine.dcf_compose import (
    CROSS_METHOD_CATEGORY,
    DcfFieldDescriptor,
    DcfMandate,
    DcfPayload,
    compose_dcf,
)
from app.engine.pipeline import run as pipeline_run

# ---------------------------------------------------------------------------
# Module-level fixtures
# ---------------------------------------------------------------------------


@pytest.fixture(scope="module")
def dcf_schema() -> dict:
    schema_path = (
        Path(__file__).resolve().parents[1] / "app" / "schemas" / "dcf_schema.json"
    )
    with open(schema_path) as f:
        return json.load(f)


@pytest.fixture(scope="module")
def mandates_census() -> dict:
    census_path = (
        Path(__file__).resolve().parents[1]
        / "coordination" / "dcf_mandates_census.json"
    )
    with open(census_path) as f:
        return json.load(f)


def _flows(*qs):
    return [Flow(id=f"f{i+1}", name=f"flow{i+1}", q5=q) for i, q in enumerate(qs)]


# Three representative cases — wiktor (full overlays), arce (q7=A → logistics off),
# briassoulis (q7=None, q1=C consequential, q2=B ex-ante).
@pytest.fixture()
def case_wiktor(schemas):
    case = Case(
        q1=Q1.B, q2=Q2.B, q3=Q3(env=True, eco=True), q4={Q4.E},
        q6a=Q6a.WASTEWATER_SLUDGE_BIOFACTORIES, q6b=Q6b.TRL7_8, q7=Q7.B,
        flows=_flows(Q5.a, Q5.c, Q5.c),
    )
    pipeline_run(case, schemas)
    return case


@pytest.fixture()
def case_arce(schemas):
    case = Case(
        q1=Q1.B, q2=Q2.A, q3=Q3(env=True), q4={Q4.E},
        q6a=Q6a.PLASTICS_PACKAGING, q6b=Q6b.TRL9, q7=Q7.A,
        flows=_flows(Q5.b, Q5.c),
    )
    pipeline_run(case, schemas)
    return case


@pytest.fixture()
def case_briassoulis(schemas):
    case = Case(
        q1=Q1.C, q2=Q2.B, q3=Q3(env=True, eco=True, soc=True), q4={Q4.E},
        q6a=Q6a.BIOBASED_POLYMERS, q6b=Q6b.TRL9, q7=None,
        flows=_flows(Q5.b, Q5.c),
    )
    pipeline_run(case, schemas)
    return case


# ---------------------------------------------------------------------------
# Top-level DcfPayload shape
# ---------------------------------------------------------------------------


def test_payload_returns_pydantic_model(case_wiktor, dcf_schema, mandates_census):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    assert isinstance(payload, DcfPayload)


def test_payload_carries_case_metadata(case_wiktor, dcf_schema, mandates_census):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    assert payload.case_id == str(case_wiktor.id)
    assert payload.ilcd_situation == "ILCD Situation A"


def test_payload_serializes_to_json(case_wiktor, dcf_schema, mandates_census):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    # Must be JSON-serializable for the API
    blob = payload.model_dump_json()
    parsed = json.loads(blob)
    assert parsed["case_id"] == str(case_wiktor.id)


# ---------------------------------------------------------------------------
# Section structure
# ---------------------------------------------------------------------------


def test_all_sections_present_in_spec_order(case_wiktor, dcf_schema, mandates_census):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    section_ids = [s.id for s in payload.sections]
    assert section_ids == [
        "actors", "flow_matrix", "flow_classification", "reference_scenario", "logistics", "costs",
        "infrastructure", "methodological_choices", "network_diagram",
    ]


def test_flow_classification_follows_the_dimensions_not_q5(
        case_wiktor, case_arce, dcf_schema, mandates_census):
    """Audit I-09: the legal and economic tests are the analyst's judgements for
    every flow; only the dimension decides which of them apply (the DCF predicates
    cannot read Q5 anyway)."""
    def ids(case):
        sec = next(s for s in compose_dcf(case, dcf_schema, mandates_census).sections
                   if s.id == "flow_classification")
        return sec.active, {f.id for f in sec.fields}
    w_active, wiktor = ids(case_wiktor)          # ENV + ECO
    a_active, arce = ids(case_arce)              # ENV only
    assert w_active and a_active
    assert {"classif.flow_id", "classif.independent_market", "classif.legal_class",
            "classif.eow_status", "classif.edge_case", "classif.evidence"} <= arce
    assert "classif.avoidable" in wiktor and "classif.avoidable" not in arce       # q3.eco
    assert "classif.zero_burden_point" in wiktor and "classif.zero_burden_point" in arce  # q3.env


def test_flow_classification_is_off_for_a_social_only_case(schemas, dcf_schema, mandates_census):
    case = Case(q1=Q1.B, q2=Q2.A, q3=Q3(soc=True), q4={Q4.E}, q6a=Q6a.PLASTICS_PACKAGING,
                q6b=Q6b.TRL9, q7=Q7.A, flows=_flows(Q5.a))
    pipeline_run(case, schemas)
    sec = next(s for s in compose_dcf(case, dcf_schema, mandates_census).sections
               if s.id == "flow_classification")
    assert sec.active is False


def test_data_sections_have_active_fields(case_wiktor, dcf_schema, mandates_census):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    actors = next(s for s in payload.sections if s.id == "actors")
    flows = next(s for s in payload.sections if s.id == "flow_matrix")
    infra = next(s for s in payload.sections if s.id == "infrastructure")
    assert actors.active is True and len(actors.fields) > 0
    assert flows.active is True and len(flows.fields) > 0
    assert infra.active is True and len(infra.fields) > 0


def test_logistics_enabled_even_when_q7_a(case_arce, dcf_schema, mandates_census):
    """Q7=A used to switch Logistics off. Co-located links are routes too and the
    break-even distance is asked for every flow (D4.1 §13.3.1, D4.2 §4.3; I-08)."""
    payload = compose_dcf(case_arce, dcf_schema, mandates_census)
    logistics = next(s for s in payload.sections if s.id == "logistics")
    assert logistics.active is True
    ids = {f.id for f in logistics.fields}
    assert {"route.break_even_distance_km", "route.break_even_basis", "route.transport_sensitivity"} <= ids


def test_break_even_mandates_reach_the_dcf_for_every_q7(case_arce, case_wiktor, dcf_schema, mandates_census):
    """lca_hc_21 (all cases) and lcc_hc_06 (economic dimension on) are listed as
    obligations with their new, unconditional statement."""
    def obligations(case):
        payload = compose_dcf(case, dcf_schema, mandates_census)
        return {o.id: o for o in payload.obligations}
    arce, wiktor = obligations(case_arce), obligations(case_wiktor)
    assert "lca_hc_21" in arce and "lca_hc_21" in wiktor
    assert "lcc_hc_06" in wiktor and "lcc_hc_06" not in arce      # arce is env-only
    assert "if Q7" not in wiktor["lca_hc_21"].statement
    assert wiktor["lca_hc_21"].source_section == "D4.1 §12.2.1"


def test_transport_coupling_rules_are_listed_for_every_q7(case_arce, case_wiktor, dcf_schema, mandates_census):
    """IR-12 and B-05 follow the dimensions that model transport (audit I-08): the
    co-located, environment-only Arce case gets them too."""
    for case in (case_arce, case_wiktor):
        ids = {r["rule_id"] for r in case.applicable_rules}
        assert {"IR-12", "B-05"} <= ids
        obligations = {o.id for o in compose_dcf(case, dcf_schema, mandates_census).obligations}
        assert {"IR-12", "B-05"} <= obligations


def test_logistics_is_off_for_a_social_only_case(schemas, dcf_schema, mandates_census):
    """With only the social dimension there is no transport to model or break-even to ask for."""
    case = Case(q1=Q1.B, q2=Q2.A, q3=Q3(soc=True), q4={Q4.E}, q6a=Q6a.PLASTICS_PACKAGING,
                q6b=Q6b.TRL9, q7=Q7.B, flows=_flows(Q5.a))
    pipeline_run(case, schemas)
    logistics = next(s for s in compose_dcf(case, dcf_schema, mandates_census).sections
                     if s.id == "logistics")
    assert logistics.active is False


def test_logistics_enabled_when_q7_b(case_wiktor, dcf_schema, mandates_census):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    logistics = next(s for s in payload.sections if s.id == "logistics")
    assert logistics.active is True
    assert len(logistics.fields) > 0


def test_field_descriptor_carries_metadata(case_wiktor, dcf_schema, mandates_census):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    actors = next(s for s in payload.sections if s.id == "actors")
    sample = next(f for f in actors.fields if f.id == "actor.role")
    assert isinstance(sample, DcfFieldDescriptor)
    assert sample.type == "enum"
    assert sample.enum_values is not None
    # the arrows say who gives and receives: "partner" replaces producer/consumer,
    # which stay legal for stored rows but are no longer offered (UX round 5, D6)
    assert "partner" in sample.enum_values and "producer" not in sample.enum_values


# ---------------------------------------------------------------------------
# Predicate filtering semantics
# ---------------------------------------------------------------------------


def test_wiktor_has_capex_fields_q2_d(case_wiktor, dcf_schema, mandates_census):
    """q2=B (not yet) → infra capex fields should activate."""
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    infra = next(s for s in payload.sections if s.id == "infrastructure")
    ids = {f.id for f in infra.fields}
    assert "infra.capex_amount" in ids
    assert "infra.amortization_period_y" in ids
    # no future operating year, TRL 7-8, no long horizon, but exchanges that do not
    # take place yet (Q2 = B): an ex-ante study takes a future background (decision d42-93)
    assert "infra.ssp_rcp_scenario" in ids


def _infra_ids(case, schemas, dcf_schema, mandates_census) -> set[str]:
    pipeline_run(case, schemas)
    payload = compose_dcf(case, dcf_schema, mandates_census)
    return {f.id for f in next(s for s in payload.sections if s.id == "infrastructure").fields}


def test_ssp_rcp_follows_the_future_background(schemas, dcf_schema, mandates_census):
    """The SSP/RCP field follows the one study horizon of lca_mc_21 / lcc_hc_23
    (review 2026-10-18; decision d42-93, 2026-12-03): an operating park whose
    assets outlive the threshold asks it, and so does any ex-ante study (Q2 = B,
    exchanges that do not take place yet, even at TRL 9 and a short horizon); an
    ex-post study at TRL 9 within the threshold does not."""
    base = dict(q1=Q1.B, q3=Q3(env=True, eco=True), q4={Q4.E}, q6b=Q6b.TRL9, q7=Q7.B,
                flows=_flows(Q5.c))
    park = Case(q2=Q2.A, asset_lifetime_years=30, **base)
    assert "infra.ssp_rcp_scenario" in _infra_ids(park, schemas, dcf_schema, mandates_census)
    planned = Case(q2=Q2.B, **base)
    assert "infra.ssp_rcp_scenario" in _infra_ids(planned, schemas, dcf_schema, mandates_census)
    running = Case(q2=Q2.A, **base)
    assert "infra.ssp_rcp_scenario" not in _infra_ids(running, schemas, dcf_schema, mandates_census)


def test_shared_assets_ask_capex_and_amortisation_ex_post(schemas, dcf_schema, mandates_census):
    """B-06 asks matching amortisation periods for dedicated shared assets (Q12)
    whatever Q2 says, so the DCF asks them on an operating park too."""
    base = dict(q1=Q1.B, q2=Q2.A, q3=Q3(env=True, eco=True), q4={Q4.E}, q6b=Q6b.TRL9,
                q7=Q7.B, flows=_flows(Q5.c))
    ids = _infra_ids(Case(dedicated_shared_assets=True, **base), schemas, dcf_schema, mandates_census)
    assert {"infra.capex_amount", "infra.amortization_period_y", "infra.discount_rate_pct"} <= ids
    ids = _infra_ids(Case(dedicated_shared_assets=False, **base), schemas, dcf_schema, mandates_census)
    assert "infra.capex_amount" not in ids


def test_arce_no_capex_q2_a(case_arce, dcf_schema, mandates_census):
    """q2=A → infra capex fields off (only existing infra raccolto)."""
    payload = compose_dcf(case_arce, dcf_schema, mandates_census)
    infra = next(s for s in payload.sections if s.id == "infrastructure")
    ids = {f.id for f in infra.fields}
    assert "infra.capex_amount" not in ids
    assert "infra.year_built" in ids  # always-on (row_condition handles per-row)


def test_briassoulis_has_marginal_market_q1_c(
    case_briassoulis, dcf_schema, mandates_census
):
    """q1=C → flow.marginal_market_ref should activate (consequential)."""
    payload = compose_dcf(case_briassoulis, dcf_schema, mandates_census)
    flows = next(s for s in payload.sections if s.id == "flow_matrix")
    ids = {f.id for f in flows.fields}
    assert "flow.marginal_market_ref" in ids


def test_wiktor_no_marginal_market_q1_b(case_wiktor, dcf_schema, mandates_census):
    """q1=B → consequential field off."""
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    flows = next(s for s in payload.sections if s.id == "flow_matrix")
    ids = {f.id for f in flows.fields}
    assert "flow.marginal_market_ref" not in ids


@pytest.mark.parametrize("fixture", ["case_wiktor", "case_arce"])
def test_flow_quality_is_asked_whatever_the_case_sector(fixture, request, dcf_schema, mandates_census):
    """Q6a describes the case and decides nothing since 2026-10-18: purity and
    contamination (optional) are asked for every flow, backhaul for every route."""
    case = request.getfixturevalue(fixture)
    payload = compose_dcf(case, dcf_schema, mandates_census)
    flows = next(s for s in payload.sections if s.id == "flow_matrix")
    ids = {f.id for f in flows.fields}
    assert {"flow.quality.purity_pct", "flow.quality.contamination_level"} <= ids


def test_briassoulis_q3_soc_unlocks_actor_size(
    case_briassoulis, dcf_schema, mandates_census
):
    """q3.soc=True → actor.size_class on (S-LCA overlay)."""
    payload = compose_dcf(case_briassoulis, dcf_schema, mandates_census)
    actors = next(s for s in payload.sections if s.id == "actors")
    ids = {f.id for f in actors.fields}
    assert "actor.size_class" in ids


# ---------------------------------------------------------------------------
# Methodological choices (section 5.5)
# ---------------------------------------------------------------------------


def test_mandates_section_marker_present(
    case_wiktor, dcf_schema, mandates_census
):
    """The methodological_choices section exists as a marker (no fields)."""
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    sec = next(s for s in payload.sections if s.id == "methodological_choices")
    assert sec.active is True
    assert sec.fields == []  # mandates live in payload.mandates_by_category


def test_mandates_by_category_populated(case_wiktor, dcf_schema, mandates_census):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    assert len(payload.mandates_by_category) > 0
    # categories declared in schema's auto_source
    for category, mandates in payload.mandates_by_category.items():
        assert isinstance(mandates, list)
        assert len(mandates) > 0
        for m in mandates:
            assert isinstance(m, DcfMandate)
            assert m.category == category


def test_only_activated_mandates_in_payload(
    case_wiktor, dcf_schema, mandates_census
):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    activated = set(case_wiktor.activated_nodes)
    for mandates in payload.mandates_by_category.values():
        for m in mandates:
            assert m.node_id in activated


def test_briassoulis_has_slca_mandates(
    case_briassoulis, dcf_schema, mandates_census
):
    """q3.soc=True (S-LCA active) should activate stakeholder_materiality
    mandates."""
    payload = compose_dcf(case_briassoulis, dcf_schema, mandates_census)
    cats = set(payload.mandates_by_category.keys())
    assert "stakeholder_materiality" in cats


def test_mandate_count_tracks_the_active_dimensions(
    case_wiktor, case_arce, case_briassoulis, dcf_schema, mandates_census
):
    """The §5.5 mandate set follows the dimensions the case switched on.

    It used to be near-uniform across cases because every LCC and S-LCA
    node activated regardless of Q3 — which is what `lcc_trig_01`
    ("q3.eco=false" -> "all LCC nodes deactivated") says must not happen.
    A case with no economic dimension is no longer handed the economic
    mandates.
    """
    counts = {}
    for label, case in (
        ("wiktor", case_wiktor),
        ("arce", case_arce),
        ("briassoulis", case_briassoulis),
    ):
        payload = compose_dcf(case, dcf_schema, mandates_census)
        counts[label] = sum(len(v) for v in payload.mandates_by_category.values())
        methods = {
            m.method
            for group in payload.mandates_by_category.values()
            for m in group
        }
        if case.lcc_type == LccType.DEACTIVATED:
            assert "LCC" not in methods, f"{label}: LCC mandates on a case without LCC"
        if case.slca_activation_state == SlcaActivationState.DEACTIVATED:
            assert "SLCA" not in methods, f"{label}: S-LCA mandates without S-LCA"

    for label, count in counts.items():
        assert 15 <= count <= 90, f"unexpected mandate count for {label}: {count}"

def test_network_render_spec_present(case_wiktor, dcf_schema, mandates_census):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    assert payload.network_render_spec is not None
    assert "nodes" in payload.network_render_spec
    assert "edges" in payload.network_render_spec


def test_network_section_active(case_wiktor, dcf_schema, mandates_census):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    sec = next(s for s in payload.sections if s.id == "network_diagram")
    assert sec.active is True
    assert sec.fields == []  # derived section, no fields


# ---------------------------------------------------------------------------
# Unified obligations (mandates + triggered cross-method rules)
# ---------------------------------------------------------------------------


def test_obligations_merge_mandates_and_triggered_rules(
    case_wiktor, dcf_schema, mandates_census
):
    """One list, two origins: documenting is the same job for both."""
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    origins = {o.origin for o in payload.obligations}
    assert origins == {"mandate", "rule"}

    mandates = sum(1 for o in payload.obligations if o.origin == "mandate")
    assert mandates == sum(len(v) for v in payload.mandates_by_category.values())
    rules = [o for o in payload.obligations if o.origin == "rule"]
    assert len(rules) == len(case_wiktor.applicable_rules)


def test_rule_obligations_keep_their_traceability(
    case_wiktor, dcf_schema, mandates_census
):
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    rules = {o.id: o for o in payload.obligations if o.origin == "rule"}
    assert rules, "expected this fixture to trigger cross-method rules"
    for rule in rules.values():
        assert rule.title, f"{rule.id} has no rule name"
        assert rule.category == CROSS_METHOD_CATEGORY
        assert rule.method in {"LCA", "LCC", "SLCA", "cross-method"}


def test_a_switched_off_method_contributes_no_obligation(
    case_arce, dcf_schema, mandates_census
):
    """q3 without the social dimension means no S-LCA node activates, so
    no S-LCA mandate can reach the list."""
    payload = compose_dcf(case_arce, dcf_schema, mandates_census)
    if case_arce.slca_activation_state == SlcaActivationState.DEACTIVATED:
        assert not [o for o in payload.obligations if o.method == "SLCA"]
    if case_arce.lcc_type == LccType.DEACTIVATED:
        assert not [o for o in payload.obligations if o.method == "LCC"]


# ---------------------------------------------------------------------------
# Costs & Revenues section
# ---------------------------------------------------------------------------


def _costs(case, dcf_schema, mandates_census):
    payload = compose_dcf(case, dcf_schema, mandates_census)
    return next(s for s in payload.sections if s.id == "costs")


def test_costs_section_is_off_without_the_economic_dimension(
    schemas, dcf_schema, mandates_census
):
    """No LCC configured means no economic data to collect. Before this
    section existed the analyst activated ECO, got a KPI suite promising
    NPV and IRR, and had nowhere to write the disposal cost the symbiosis
    avoids — the number the business case turns on."""
    case = Case(
        q1=Q1.B, q2=Q2.A, q3=Q3(env=True), q4={Q4.E},
        q6a=Q6a.PULP_PAPER, q6b=Q6b.TRL9, q7=Q7.B,
        flows=[Flow(id="f1", name="x", q5=Q5.a)],
    )
    pipeline_run(case, schemas)
    section = _costs(case, dcf_schema, mandates_census)
    assert section.active is False
    assert section.fields == []


def test_costs_section_asks_for_the_counterfactual(
    schemas, dcf_schema, mandates_census
):
    case = Case(
        q1=Q1.B, q2=Q2.A, q3=Q3(env=True, eco=True), q4={Q4.E},
        q6a=Q6a.PULP_PAPER, q6b=Q6b.TRL9, q7=Q7.B,
        flows=[Flow(id="f1", name="x", q5=Q5.a)],
    )
    pipeline_run(case, schemas)
    section = _costs(case, dcf_schema, mandates_census)
    ids = {f.id for f in section.fields}
    assert section.active is True
    assert "cost.current_disposal_cost" in ids
    assert "cost.exchange_price" in ids
    # the currency year is the one field that makes the others comparable
    assert next(f for f in section.fields if f.id == "cost.currency_year").required


def test_prospective_only_cost_fields_stay_off_for_an_ex_post_study(
    schemas, dcf_schema, mandates_census
):
    """Contract horizon and price volatility bound a payback; a
    retrospective study has neither to declare."""
    common = dict(
        q1=Q1.B, q3=Q3(env=True, eco=True), q4={Q4.E}, q6a=Q6a.PULP_PAPER,
        q6b=Q6b.TRL9, q7=Q7.B, flows=[Flow(id="f1", name="x", q5=Q5.a)],
    )
    ex_post = Case(q2=Q2.A, **common)
    ex_ante = Case(q2=Q2.B, **common)
    pipeline_run(ex_post, schemas)
    pipeline_run(ex_ante, schemas)

    off = {f.id for f in _costs(ex_post, dcf_schema, mandates_census).fields}
    on = {f.id for f in _costs(ex_ante, dcf_schema, mandates_census).fields}
    assert "cost.contract_horizon_y" not in off
    assert "cost.contract_horizon_y" in on
    assert "cost.price_volatility" in on


def test_measured_or_projected_quantities_follow_q2(schemas, dcf_schema, mandates_census):
    """Q2 = A asks measured quantities, Q2 = B projected ones (review 2026-10-18)."""
    for q2, present, absent in ((Q2.A, "flow.quantity_measured", "flow.quantity_projected"),
                                (Q2.B, "flow.quantity_projected", "flow.quantity_measured")):
        case = Case(q1=Q1.A, q2=q2, q3=Q3(env=True), flows=_flows(Q5.c))
        pipeline_run(case, schemas)
        fields = {f.id for sec in compose_dcf(case, dcf_schema, mandates_census).sections for f in sec.fields}
        assert present in fields and absent not in fields, q2


def test_alternative_scenarios_open_the_projected_fields_whatever_q2(schemas, dcf_schema, mandates_census):
    """Scenarios belong to every study (D4.1 §4.3.3): an ex-post case with
    alternatives also asks the projected data of those alternatives."""
    from app.domain.models import AlternativeScenario
    case = Case(q1=Q1.B, q2=Q2.A, q3=Q3(env=True, eco=True), flows=_flows(Q5.c),
                alternative_scenarios=[AlternativeScenario(id="s1", label="expansion")])
    pipeline_run(case, schemas)
    fields = {f.id for sec in compose_dcf(case, dcf_schema, mandates_census).sections for f in sec.fields}
    assert {"flow.quantity_measured", "flow.quantity_projected", "infra.capex_amount"} <= fields


def test_legacy_sectors_are_not_offered(case_wiktor, dcf_schema, mandates_census):
    # UX round 2026-11-03: "(legacy)" duplicates of current sectors in the dropdowns
    payload = compose_dcf(case_wiktor, dcf_schema, mandates_census)
    offered = {v for sec in payload.sections for f in sec.fields for v in (f.enum_values or [])}
    assert not offered & {"wastewater_biofactories", "agri_food", "process_industry"}


def test_legacy_sectors_are_not_offered_in_the_localized_labels(case_wiktor, dcf_schema, mandates_census):
    # UX round 4 (P1-14): the q6a vocabulary of enum_ref fields still listed them
    from app.services.dcf_terms import localize
    payload = localize(compose_dcf(case_wiktor, dcf_schema, mandates_census), "it")
    labels = {k for sec in payload.sections for f in sec.fields for k in (f.enum_labels or {})}
    assert not labels & {"wastewater_biofactories", "agri_food", "process_industry"}


def test_methodological_choices_resolve_one_branch_per_flow(schemas, dcf_schema, mandates_census):
    # UX round 4 (P2-05): lca_hc_17 listed "NO zero-burden (interdependent) | Standard zero-burden test"
    from app.domain.models import Case
    case = Case(q1="B", decision_context="micro", q2="B", q3={"env": True, "eco": True, "soc": False},
                q4=["E"], policy_objective=False,
                flows=[{"id": "f1", "name": "Lignin", "q5": "d"}, {"id": "f2", "name": "Steam", "q5": "b"}])
    pipeline_run(case, schemas)
    payload = compose_dcf(case, dcf_schema, mandates_census)
    stmt = {o.id: o.statement for o in payload.obligations}
    # one sentence per class, the same as the result page (UX round 5, Fable D1/D5)
    assert stmt["lca_hc_17"] == (
        "Lignin: one expanded multifunctional system: modelled as a determining co-product, never "
        "zero burden (D4.1 §8.3.6 Step 2); Steam: economic value test: who pays whom is not settled, "
        "so both readings, zero burden and substitution, are reported "
        "with a sensitivity analysis (D4.1 §8.3.2)"
    )
    assert not any(" | " in s for s in stmt.values())


def test_methodological_choices_speak_the_reader_language(case_wiktor, dcf_schema, mandates_census):
    # UX round 4 (P1-04, P2-03): raw categories, "Mandate", English rules, triggers as code
    from app.services.dcf_terms import localize
    payload = localize(compose_dcf(case_wiktor, dcf_schema, mandates_census), "it")
    ir01 = next(o for o in payload.obligations if o.id == "IR-01")
    assert ir01.title == "Unità funzionale condivisa" and ir01.origin_label == "Richiesto fra i metodi"
    assert ir01.category_label == "Regole fra i metodi"
    assert ir01.because and "dims active" not in ir01.because
    assert all(o.category_label and "_" not in o.category_label for o in payload.obligations)


def test_a_per_flow_mandate_names_only_the_flows_that_trigger_it(schemas, dcf_schema, mandates_census):
    """MFCA (lcc_hc_38) holds for Q5 = b flows: it names them, and its reason
    lists only them (UX round 5, Fable D8)."""
    case = Case(
        q1=Q1.B, q2=Q2.A, q3=Q3(env=True, eco=True), q4={Q4.B}, q7=Q7.B,
        flows=[Flow(id="f1", name="Whey", q5=Q5.a), Flow(id="f2", name="Digestate", q5=Q5.b)],
    )
    pipeline_run(case, schemas)
    payload = compose_dcf(case, dcf_schema, mandates_census)
    [mfca] = [o for o in payload.obligations if o.id == "lcc_hc_38"]
    assert mfca.statement.startswith("Digestate: ")
    assert mfca.because == "Q5 = Digestate: b"
