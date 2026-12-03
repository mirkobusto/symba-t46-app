"""L0 — Trigger node computation.

Derives the 3 L0 trigger nodes from Q1-Q3 BEFORE any L1/L2/L3 logic runs.
These are deterministic functions of the user answers; they have no
violation semantics — they simply COMPUTE state that downstream phases
read. By convention these are the only 3 nodes with lifecycle_layer=L0.

    lca_t1         (Q9; Q1)    -> Case.ilcd_situation   (unanswered Q9: Q1, with a note)
    lcc_trig_01    (Q3.eco,Q10; Q1) -> Case.lcc_type  (unanswered Q10: Q1, with a note)
    slca_t_01      (Q3.soc)    -> Case.slca_activation_state

Mapping source: backend/app/schemas/phase1_nodes.json — entries
`lca_t1`, `lcc_trig_01`, `slca_t_01`. The JSON `default_value` blocks
encode the mapping in human-readable strings; this module re-encodes
the same logic against the typed enums in app.domain.enums (which is
the source of truth for serialized values; the JSON strings are
documentation).

Note on `lca_t1`: its JSON table only discriminates on `q1` and lists `q2`
in `trigger_q`; that table documents the Q1-only mapping, which is what
applies, with a note, when Q9 (decision and scale) is unanswered (cases saved
before Q9 existed). With Q9
answered the situation comes from `_derive_ilcd_situation` (D4.1 Table 1),
and Q2 is consulted only for a note. The same holds for `lcc_trig_01` and Q10. Nodes that read the situation or the LCC type use the derived
state through the `ilcd=` / `lcc_type=` branch keys. Update the JSON tables
and this module together.
"""
from __future__ import annotations

from typing import Any

from app.domain.enums import (
    Q1,
    Q2,
    Q4,
    Q5,
    DecisionContext,
    IlcdSituation,
    LccType,
    OperatingStart,
    Q6a,
    Q6b,
    SlcaActivationState,
    StudyPurpose,
)
from app.domain.models import Case
from app.engine.loader import LoadedSchemas

_VALID_Q1 = frozenset({Q1.A, Q1.B, Q1.C, Q1.D, Q1.E})

_ILCD_BY_Q1: dict[Q1, IlcdSituation] = {
    Q1.A: IlcdSituation.SITUATION_A,
    Q1.B: IlcdSituation.SITUATION_A,   # "A multi-actor" retired 2026-10-15: not a D4.1 category
    Q1.C: IlcdSituation.SITUATION_B,
    Q1.D: IlcdSituation.SITUATION_C2,
    Q1.E: IlcdSituation.SITUATION_C1,
}


def _compute_ilcd_situation(q1: Q1 | None) -> IlcdSituation:
    if q1 not in _VALID_Q1:
        raise ValueError(f"Invalid Q1: {q1!r}")
    return _ILCD_BY_Q1[q1]


# Q9 (D4.1 Table 1): the situation follows the decision and its scale, not the
# subject of the study (owner decision 2026-10-15: Q9 wins over Q1, Q1=D included).
# Q1 is only the fallback for cases saved without Q9. "A multi-actor" is no longer
# produced: D4.1 Table 1 has Situations A, B and C only (L00598-602).
_S = IlcdSituation
_N, _M, _X, _R = (DecisionContext.NONE, DecisionContext.MICRO, DecisionContext.STRUCTURAL,
                  DecisionContext.CORPORATE_REPORT)


def _micro(q1: Q1) -> IlcdSituation:
    return _S.SITUATION_A


# Where the explicit answer contradicts what Q1 implies the engine says so (a
# warning, never a block, never a silent change). Q1 implies: A/B limited
# consequences, C structural, D company reporting, E no decision.
_DECISION_WARNINGS: dict[tuple[Q1, DecisionContext], tuple[str, str, str]] = {
    (Q1.C, _M): ("decision_scale_vs_q1", "c_micro", "Q1 (sector-wide pre-feasibility) usually means consequences at "
                 "structural scale; you answered limited consequences, so the study is treated as ILCD "
                 "Situation A. D4.1 §4.3.4: do not choose Consequential LCA simply because a decision is "
                 "being made."),
    (Q1.E, _M): ("decision_scale_vs_q1", "e_micro", "Q1=E (monitoring) implies no decision; you answered that a decision "
                 "with limited consequences is supported, so the study is treated as ILCD Situation A."),
    (Q1.E, _X): ("decision_scale_vs_q1", "e_structural", "Q1=E (monitoring) implies no decision; you answered that a decision "
                 "with structural consequences is supported, so the study is treated as ILCD Situation B."),
}
_Q1_D_NOT_CORPORATE = ("q1_d_not_corporate", "Q1=D describes one company's sustainability reporting, but Q9 "
                       "says the study is not a corporate report; the ILCD situation follows Q9. Strict "
                       "corporate reporting (allocation, no credits) is ILCD Situation C2 (D4.1 §7.2.3).")


def _derive_ilcd_situation(case: Case) -> tuple[IlcdSituation, list[dict[str, Any]]]:
    """ILCD situation and the notes about it.

    Q9 unanswered: the Q1 mapping, with a note asking for Q9 (Q9 is required in
    the questionnaire since 2026-10-15; Q1 describes the subject and decides only
    for cases saved before Q9 existed). Q9 answered: D4.1 Table 1 and §7.2.3, plus a note when it contradicts Q1. A
    structural answer needs the market screening (Q9b): without it the study stays
    Situation A, B being a sensitivity (L00662). In every case a note when
    Situation C meets an ex-ante Q2 (audit I-06).
    """
    base = _compute_ilcd_situation(case.q1)   # raises on an invalid Q1
    decision = case.decision_context
    notes: list[dict[str, Any]] = []
    if decision is None:
        situation = base
        notes.append({"code": "q9_unanswered", "params": {"situation": situation.value.split()[-1]}, "message": (
            f"Q9 is not answered, so the ILCD situation ({situation.value}) is read off Q1, as for cases "
            "saved before Q9 existed. Answer Q9: D4.1 Table 1 sets the situation by the decision and the "
            "scale of its consequences, not by the subject of the study.")})
    else:
        if decision == _X:
            # B only on a documented screening: the burden of proof is on the
            # study (D4.1 §4.3.4, L00652/L00662), so an unanswered follow-up
            # counts as "no" (decided by Fable, UX round 4, P2-01)
            if case.market_screening_documented is True:
                situation = _S.SITUATION_B
            elif case.market_screening_documented is False:
                situation = _micro(case.q1)
                notes.append({"code": "structural_without_screening", "message": (
                    "Q9 says the effects are structural, but the market screening is not documented: the "
                    "study is treated as ILCD Situation A, and Situation B must be tested as a sensitivity "
                    "(ILCD Handbook 2010, §5.3).")})
            else:
                situation = _micro(case.q1)
                notes.append({"code": "structural_screening_missing", "message": (
                    "Q9 says the effects are structural, but whether the market screening is documented is "
                    "not answered: the study is treated as ILCD Situation A, with Situation B as a "
                    "sensitivity, until the screening is documented (D4.1 §4.3.4; ILCD Handbook 2010, §5.3). "
                    "Answer the follow-up to Q9 once it is.")})
        elif decision == _M:
            situation = _micro(case.q1)
        elif decision == _N:
            situation = _S.SITUATION_C1
        else:
            situation = _S.SITUATION_C2
        if (case.q1, decision) in _DECISION_WARNINGS:
            code, variant, message = _DECISION_WARNINGS[(case.q1, decision)]
            notes.append({"code": code, "message": message, "params": {"variant": variant}})
        if case.q1 == Q1.D and decision != _R:
            notes.append({"code": _Q1_D_NOT_CORPORATE[0], "message": _Q1_D_NOT_CORPORATE[1]})
    # "No decision" presupposes an existing network (D4.1 L00602): Situation C with
    # exchanges that do not take place yet is a contradiction worth a note.
    if situation in {_S.SITUATION_C1, _S.SITUATION_C2} and case.q2 == Q2.B:
        notes.append({
            "code": "documentation_vs_ex_ante",
            "message": "ILCD Situation C documents exchanges that already take place, but Q2 says they "
                       "do not take place yet. Check that the situation is the one you mean.",
        })
    return situation, notes


def _derive_lcc_type(case: Case) -> tuple[LccType, list[dict[str, Any]]]:
    """LCC type and the notes about it. Runs after the ILCD situation.

    Strict reporting of one company (Situation C2) keeps the company-level costing,
    "C-LCC only" (declared T4.6 choice: no network level). Otherwise C-LCC per
    partner + E-LCC at network level, plus the S-LCC when the study serves a public
    policy or planning objective (D4.2 §2.3, L00497). Without the environmental
    dimension there is no E-LCC: C-LCC per partner + network consolidation (C+N),
    plus the S-LCC on a policy objective (C+N+S). Q10 unanswered: inferred from
    Q1 (yes only for Q1=C), as before Q10 existed, with a note asking for Q10
    (required in the questionnaire when the economic dimension is on).
    """
    if not case.q3.eco:
        return LccType.DEACTIVATED, []
    if case.q1 not in _VALID_Q1:
        raise ValueError(f"Invalid Q1: {case.q1!r}")
    notes: list[dict[str, Any]] = []
    policy = case.policy_objective
    if case.ilcd_situation == _S.SITUATION_C2:
        if policy:
            notes.append({"code": "c2_keeps_c_lcc", "message": "Strict reporting of one company (ILCD "
                          "Situation C2) keeps the company-level costing (C-LCC only) whatever Q10 says: it "
                          "is a T4.6 design choice, since a single company has no network level."})
        return LccType.C_LCC_ONLY, notes
    if policy is None:
        policy = case.q1 == Q1.C
        notes.append({"code": "q10_unanswered", "params": {"variant": "yes" if policy else "no"}, "message": (
            "Q10 is not answered, so whether the study serves a public objective is read off Q1: the "
            "societal LCC is " + ("added" if policy else "not added") + ", as for cases saved before Q10 "
            "existed. Answer Q10: D4.2 §2.3 adds the societal LCC for a public policy or planning "
            "objective or a public decision-maker, whatever the subject of the study.")})
    elif not policy and case.q1 == Q1.C:
        notes.append({"code": "policy_no_but_q1_c", "message": "Q1=C (sector-wide pre-feasibility) usually serves "
                      "a public policy; you answered that it does not, so the societal costing (S-LCC, net tax "
                      "factor, social discount rate) is not added."})
    if not case.q3.env:
        # No parallel LCA: the E-LCC has nothing to stay consistent with (D4.2 §4.1,
        # L00575); the network level is the C-LCC consolidation (L00571, L00625).
        notes.append({"code": "lcc_without_lca", "params": {"variant": "policy" if policy else "plain"}, "message": (
            "Q3 has no environmental dimension, so there is no parallel LCA: the costing is the "
            "conventional LCC of each partner, consolidated at network level (D4.2 §4.1), without the "
            "environmental LCC, which D4.2 builds on the LCA boundary." + (
                " The societal LCC keeps the net tax factor and the social discount rate, but "
                "externalities cannot be monetised without the LCA results (D4.2 §11.2)." if policy else ""))})
        return (LccType.C_LCC_PLUS_NETWORK_PLUS_S_LCC if policy else LccType.C_LCC_PLUS_NETWORK), notes
    return (LccType.E_LCC_PLUS_S_LCC_PLUS_NTF if policy else LccType.C_LCC_PLUS_E_LCC), notes


def _c2_pef_notes(case: Case) -> list[dict[str, Any]]:
    """Q4=D asks for the PEF Circular Footprint Formula, a product method; strict
    accounting of one partner (Situation C2) uses allocation and no substitution
    credits (D4.1 §7.2.3). Allocation wins (lca_mc_13/14, CIR-05); say so."""
    if case.ilcd_situation == _S.SITUATION_C2 and Q4.D in case.q4 and case.q3.env:
        return [{"code": "c2_allocation_over_pef", "message": (
            "Strict reporting of one company (ILCD Situation C2) uses allocation and no substitution "
            "credits (D4.1 §7.2.3), so the PEF Circular Footprint Formula asked by Q4=D is not applied: "
            "the CFF is a product method. If the study is a product footprint rather than a corporate "
            "report, review Q9.")}]
    if case.ilcd_situation == _S.SITUATION_B and Q4.D in case.q4 and case.q3.env:
        # decided by Fable on the UX round of 2026-11-03 (P2-01): one paradigm governs
        return [{"code": "b_consequential_over_pef", "message": (
            "Situation B asks for consequential modelling against the marginal technology (D4.1 Table 1), "
            "while EU policy alignment (Q4 = D) asks for the PEF Circular Footprint Formula, an "
            "attributional partition. The consequential model governs; run the CFF as a sensitivity and "
            "declare both in the methodological charter (D4.1 §7.3.3; D4.2 §2.2).")}]
    return []


def _slca_notes(case: Case) -> list[dict[str, Any]]:
    """S-LCA alone (Q3 = social only) is accepted, but D4.3 §3.1 presupposes the
    functional unit and boundaries of an LCA or an LCC to build on (audit I-14).
    A note, not a block: nothing is invented, and slca_hc_06 stays off."""
    q3 = case.q3
    if q3.soc and not q3.env and not q3.eco:
        return [{"code": "slca_alone", "message": "Q3 selects the social dimension only. D4.3 §3.1 builds the "
                 "S-LCA on the functional unit and the boundaries of an LCA or LCC; with none selected, "
                 "document the reference unit and the boundary in the methodological charter."}]
    return []


# D4.1 sector chapters (submitted D4.1: the former Part 2 chapters §4-§8 are §20-§24, §19.3
# "Sectors in scope"). Biobased polymers sit in §21 ("bio-based alternatives"), food
# production in §20.
PART2_CHAPTER: dict[Q6a, str] = {
    Q6a.AGRICULTURE_AGRIFOOD_BIOREFINERIES: "§20 Agri-Food and Biorefineries",
    Q6a.FOOD_PRODUCTION: "§20 Agri-Food and Biorefineries",
    Q6a.PLASTICS_PACKAGING: "§21 Plastics and Packaging",
    Q6a.BIOBASED_POLYMERS: "§21 Plastics and Packaging",
    Q6a.WASTEWATER_SLUDGE_BIOFACTORIES: "§22 Wastewater and Biofactories",
    Q6a.TEXTILE_LEATHER: "§23 Textile and Technical Textiles",
    Q6a.WASTE_VALORIZATION: "§24 Waste Valorisation",
}


def _flow_notes(case: Case) -> list[dict[str, Any]]:
    """Per-flow notes from the two optional flow answers; unanswered = none.

    Freedom-to-Act (D4.1 §8.3.3, L01021-1025): a flow a third party would buy is a
    co-product, one nobody would buy is a waste whatever the nominal price. The
    test is checked against who pays whom (Q5): a = generator pays, c = recipient
    pays, b = undecided. For Q5 = d the price does not matter (interdependent
    production is a co-product regardless of price, L01005, L01027), but a flow
    that would also sell to anyone gets a note on specificity to the partner
    (UX round 4, P3-02); Q5 = e aggregates the flow away. A note never changes Q5.
    """
    notes: list[dict[str, Any]] = []
    for f in case.flows:
        label = f"Flow '{f.name or f.id}'"
        sell = f.sellable_elsewhere
        if sell is True and f.q5 == Q5.a:
            notes.append({"code": "flow_sellable_but_waste", "params": {"flow": f.name or f.id}, "message": (
                f"{label}: Q5 says the generator pays to get rid of it (waste), but a third party would "
                "pay for it. D4.1 §8.3.3 and §8.3.6 Step 1: a flow with an independent positive market "
                "value is a co-product, and its upstream burden is shared (substitution or allocation), "
                "not cut off. Check Q5 for this flow.")})
        elif sell is False and f.q5 == Q5.c:
            notes.append({"code": "flow_price_without_market", "params": {"flow": f.name or f.id}, "message": (
                f"{label}: Q5 says the recipient pays for it (co-product), but no third party would. "
                "With a single taker the price decides (D4.1 §8.3.3): the flow is a co-product if the "
                "recipient pays what an independent buyer would pay, the price of the product the flow "
                "replaces net of its extra costs to use it; if the payment only shares costs, the flow is a "
                "waste, with zero burden from where it first reaches a non-negative value (§8.3.6 Step 4). "
                "Check the price against that benchmark.")})
        elif sell is True and f.q5 == Q5.d:
            # specificity to the partner, not the price, makes a flow interdependent:
            # a dryer built to sell the pulp to anyone is a dependent co-product plus a
            # dedicated asset (decided by Fable, UX round 4, P3-02)
            notes.append({"code": "flow_interdependent_but_marketable", "params": {"flow": f.name or f.id},
                          "message": (
                f"{label}: Q5 says the sender changed its process for this partner, and the flow would "
                "also sell to others. Both can be true for a determining co-product (D4.1 §8.3.6 Step 2). "
                "Check which it is: if the change was made to meet this partner's specification, keep d; "
                "if it was made to reach any buyer (a dryer that turns the pulp into a tradable feed), the "
                "flow is a dependent co-product (Q5 = c, substitution with the quality factor Q) and the "
                "equipment is a dedicated asset (Q12). A note never changes Q5.")})
        elif sell is not None and f.q5 == Q5.b:
            # A note, not a decision (#118): lca_mc_17 keeps the economic value
            # test for Q5 = b. Q5 records who pays whom, so the note no longer asks to
            # change it to apply the reading (decided by Fable, UX round 2026-11-03).
            # The note used to say the answer "reads it as a
            # waste" while the node said EVT, and an analyst could not tell which
            # to follow (UX round 2026-11-02).
            reading = ("a co-product (§8.3.2, burden shared)" if sell else
                       "a waste (zero burden from where it first reaches a non-negative value, §8.3.6 Step 4)")
            notes.append({"code": "flow_freedom_to_act_settles",
                          "params": {"flow": f.name or f.id, "variant": "co_product" if sell else "waste"}, "message": (
                f"{label}: Q5 leaves who pays whom open, and the Freedom-to-Act answer (D4.1 §8.3.3) "
                f"points to {reading}. The configuration keeps the economic value test with a sensitivity "
                f"analysis until the study confirms it: do not change who pays whom; record this reading in "
                f"the flow classification of the Data Collection File (Freedom-to-Act and the step of the "
                f"decision tree), which the study documents.")})
        # the sector rules are LCA modelling rules, listed only with the LCA
        # (#156): without it the note pointed to an empty list (Kimi test
        # 2026-11-04, A2-04)
        chapter = PART2_CHAPTER.get(f.sector) if f.sector and case.q3.env else None
        if chapter:
            notes.append({"code": "flow_part2_chapter",
                          "params": {"flow": f.name or f.id, "chapter": chapter.split(" ")[0]}, "message": (
                f"{label}: the sector rules of D4.1 {chapter} apply to it; they are listed under Sector rules.")})
    return notes


# Q0 study purpose (D4.1 §4.3.2). Only the two purposes whose definition fixes the
# timing are checked against Q2 ("do the exchanges the study measures already take
# place?"): analysis evaluates an existing network, design a new, planned one.
# Improvement, expansion and restructuring can measure running exchanges with the
# change as a scenario, or the change itself: no note (review 2026-10-18).
_PURPOSE_VS_Q2 = {
    StudyPurpose.ANALYSIS: (Q2.B, "the study evaluates an existing network, but Q2 says the exchanges it "
                                  "measures do not take place yet"),
    StudyPurpose.DESIGN: (Q2.A, "the study compares options for a new, planned network, but Q2 says the "
                                "exchanges already take place"),
}


def _purpose_notes(case: Case, notes_so_far: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Notes only: the purpose never changes a derived state."""
    purpose = case.study_purpose
    if purpose not in _PURPOSE_VS_Q2 or case.q2 != _PURPOSE_VS_Q2[purpose][0]:
        return []
    if any(n["code"] == "documentation_vs_ex_ante" for n in notes_so_far):
        return []   # the same contradiction, already noted from Q9
    return [{"code": "study_purpose_vs_q2", "params": {"variant": purpose.value}, "message": (
        f"Study purpose: {_PURPOSE_VS_Q2[purpose][1]}. Check the two answers (D4.1 §4.3.2).")}]


def _timing_notes(case: Case) -> list[dict[str, Any]]:
    """Exchanges said to run today (Q2 = A) in a system that operates in a future
    year or rests on a technology below TRL 7: the reference scenario and the
    costing timing follow Q2, the future background follows Q8 and Q6b, and the
    two disagree. A note, nothing changes (UX round 2026-11-02)."""
    future = case.operating_start == OperatingStart.FUTURE or case.q6b in (Q6b.TRL5_6, Q6b.TRL_LT_5)
    if case.q2 == Q2.A and future:
        return [{"code": "running_but_future", "message": (
            "Q2 says the exchanges already take place, but Q8 places operation in a future year or Q6b "
            "puts the key technology below TRL 7. A running exchange is measured today: check Q2, Q8 and "
            "Q6b. Meanwhile the reference scenario and the timing of the costing follow Q2, the future "
            "background follows Q8 and Q6b.")}]
    return []


_SHAPING_PURPOSES = {StudyPurpose.DESIGN, StudyPurpose.EXPANSION, StudyPurpose.RESTRUCTURING}


def _b_lcc_notes(case: Case) -> list[dict[str, Any]]:
    """Situation B with an environmental LCC: the LCA substitutes the marginal
    technology, the E-LCC prices at the average market (no costing node is
    consequential). D4.2 §2.2 asks one paradigm: declare the deviation
    (decided by Fable, UX round 4, P2-02)."""
    lcc = case.lcc_type.value if case.lcc_type else ""
    if case.ilcd_situation == _S.SITUATION_B and case.q3.env and case.q3.eco and "E" in lcc:
        return [{"code": "b_lcc_not_consequential", "message": (
            "Situation B: the LCA substitutes the marginal technology (D4.1 Table 1), while the "
            "environmental LCC values displaced products at the average market price of what they replace "
            "(D4.2 §6.2): this tool has no consequential costing formulation. D4.2 §2.2 asks one paradigm, "
            "identical between LCA and LCC: declare the difference in the methodological charter as a "
            "methodological deviation, and price the displaced products at the marginal supplier's price "
            "in a sensitivity.")}]
    return []


# notes about the ILCD situation speak of LCA modelling: without an LCA they
# have nothing to say (decided by Fable, UX round 4, P2-08)
_LCA_ONLY_NOTES = {"structural_without_screening", "structural_screening_missing", "design_without_screening"}


def _screening_notes(case: Case) -> list[dict[str, Any]]:
    """A study that designs, expands or restructures a network but answers Q9 =
    micro: D4.1 §4.2.3 asks the ILCD market screening for such studies (Mattila
    et al. 2012); without it the study stays A, with B as a sensitivity. The Q9
    help said so, the result did not (UX round 2026-11-02)."""
    if case.study_purpose in _SHAPING_PURPOSES and case.decision_context == DecisionContext.MICRO:
        return [{"code": "design_without_screening", "message": (
            "The study designs, expands or restructures a network and is modelled as Situation A. "
            "D4.1 §4.2.3: such studies need the ILCD market screening (Mattila et al. 2012); without it "
            "the study stays A, with Situation B as a sensitivity analysis. Document the screening, or "
            "run B as a sensitivity.")}]
    return []


def _compute_slca_state(soc: bool) -> SlcaActivationState:
    return SlcaActivationState.ACTIVE if soc else SlcaActivationState.DEACTIVATED


def run(case: Case, schemas: LoadedSchemas) -> Case:
    """Compute L0 trigger node outputs and write them onto `case`.

    Mutates `case` in place and returns it (matches the pipeline's
    fluent-mutation convention; see app/engine/pipeline.py).

    The `schemas` argument is reserved for future schema-driven L0
    logic; it is not consulted in this commit.

    Raises:
        ValueError: if `case.q1` is not one of {Q1.A..Q1.E} (covers
            `case.q1 is None`). The pipeline must collect Q1 before
            calling run.
    """
    case.ilcd_situation, case.warnings = _derive_ilcd_situation(case)   # warnings rebuilt on every run
    case.lcc_type, lcc_notes = _derive_lcc_type(case)
    case.warnings += lcc_notes
    case.slca_activation_state = _compute_slca_state(case.q3.soc)
    case.warnings += _c2_pef_notes(case)
    case.warnings += _slca_notes(case)
    case.warnings += _flow_notes(case)
    case.warnings += _purpose_notes(case, case.warnings)
    case.warnings += _timing_notes(case)
    case.warnings += _screening_notes(case)
    case.warnings += _b_lcc_notes(case)
    if not case.q3.env:
        case.warnings = [w for w in case.warnings if w["code"] not in _LCA_ONLY_NOTES]
    return case
