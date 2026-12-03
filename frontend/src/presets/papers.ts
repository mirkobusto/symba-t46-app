// Preset Case templates for the 13 paper fixtures.
//
// Mirrors backend/scripts/generate_validation_reports.py:PAPERS in
// terms of the questionnaire answers + flows. Used by PresetLoader on HomePage to seed
// the case draft with a known-good configuration so the user can
// inspect / tweak / run the pipeline against a real published case
// instead of starting from a blank form.
//
// Keep in sync with the backend script + test_12_papers_regression.

import type { Case, Q6a } from '../types/api'

export interface Preset {
  id: string
  label: string
  short_ref: string
  citation: string
  description: string
  rationale: string
  case: Partial<Case>
}

type Q5Letter = 'a' | 'b' | 'c' | 'd' | 'e'

const flows = (...qs: Q5Letter[]) =>
  qs.map((q, i) => ({ id: `f${i + 1}`, name: `Flow ${i + 1}`, q5: q }))

// flows the paper names: "flow1" told the reviewer nothing and kept the sector
// chapters from showing (UX round 2026-11-02)
const named = (...pairs: [Q5Letter, string][]) =>
  pairs.map(([q, name], i) => ({ id: `f${i + 1}`, name, q5: q }))

// the D4.1 sector chapter of what is exchanged, on every flow of a case whose Q6a is
// a sector chapter: otherwise the chapter's rules are not listed and the result
// asks for it (preset alignment 2026-11-03)
const inSector = (sector: Q6a, fs: ReturnType<typeof flows>) => fs.map((f) => ({ ...f, sector }))

// Q0, Q8, Q11 and Q12 came after these fixtures were compiled; the papers do
// not state them, so they stay unanswered. Q0 is set where it decides Q9
// (an evaluated option → A, documentation only → C1; preset alignment 2026-11-03)
const UNSTATED = ' Q0, Q8, Q11 and Q12 are not stated in the paper and stay unanswered.'
const UNSTATED_BUT_Q0 = ' Q8, Q11 and Q12 are not stated in the paper and stay unanswered.'

export const PRESETS: Preset[] = [
  {
    id: 'sokka_2011',
    short_ref: 'Sokka2011',
    label: '1. Sokka 2011 — Kymenlaakso (FI, pulp & paper)',
    citation: 'Sokka et al. (2011)',
    description: 'Six-actor IES, ENV-only LCA, RS3 improvement scenario.',
    rationale: 'Q1=B: six-actor IES (UPM Kymi + cogen + CaCO3 + ClO2 + WWTP + Kouvola town) is unambiguously a multi-actor network, not a single company. Q2=A: the exchanges operate; the RS3 \'improvement\' scenario goes on top as an alternative. Q3=ENV-only because the paper is a pure LCA. Q4=E: peer-reviewed academic. Q5=e because the entire complex is modelled as a black-box (no per-flow detail in the published data). Q6a pulp_paper, Q6b TRL9 (operational), Q7=B regional cluster. The paper\'s three reference scenarios (RS1 natural gas, RS2 peat, RS3 improvement) are reference-system and improvement assumptions the tool\'s scenarios cannot express (they vary questionnaire answers only), so none is loaded. Q9 = A (micro): the study evaluates an improvement of the complex (Q0 = improvement), a choice at plant scale that changes no market (D4.1 Table 1, §4.3.2). The A reading rests on the RS3 improvement option, which the preset cannot load; without it the case would read as C1, like Arce Bastias 2023.' + UNSTATED_BUT_Q0,
    case: {
      study_purpose: 'improvement', q1: 'B', decision_context: 'micro', q2: 'A', q3: { env: true, eco: false, soc: false }, q4: ['E'],
      flows: named(['e', 'Exchanges of the whole complex (aggregated)']), q6a: 'pulp_paper', q6b: 'TRL9', q7: 'B',
    },
  },
  {
    id: 'hashimoto_2010',
    short_ref: 'Hashimoto2010',
    label: '2. Hashimoto 2010 — Kawasaki (JP, cement)',
    citation: 'Hashimoto et al. (2010)',
    description: 'Eco-park network with current + future scenarios.',
    rationale: 'Q1=B is non-obvious: D.C. Cement is the central anchor, but the SUBJECT of the report is the network\'s CO2 savings (slag from JFE Steel, fly ash, plastics, pulp sludge from Corelex), not D.C. Cement\'s ESG report. Disambiguation rule \'who is the SUBJECT?\' applies → B. Q2=A: S2 (current IS, operating) is compared with S1 (no IS); S3 cluster-improved and S4 regional-extended go on top as alternatives. Q5 mixed: slag (a, A pays B) and by-products (c, B pays A). Q9 = A (micro): besides the current network, the study explores the S3 and S4 alternatives, choices whose effects stay within the plants involved.' + UNSTATED,
    case: {
      q1: 'B', decision_context: 'micro', q2: 'A', q3: { env: true, eco: false, soc: false }, q4: ['E'],
      flows: named(['a', 'Slag to the cement kiln'], ['c', 'By-products to the cement kiln']), q6a: 'cement_construction', q6b: 'TRL9', q7: 'B',
    },
  },
  {
    id: 'daddi_2017',
    short_ref: 'Daddi2017',
    label: '3. Daddi 2017 — Santa Croce tannery (IT)',
    citation: 'Daddi et al. (2017)',
    description: 'Cluster of 6 municipalities + WWT, S3a/S3b water reuse.',
    rationale: 'Cluster of 6 municipalities + WWT facility = clear Q1=B (multi-actor cluster). Q2=A because the paper compares S1 (current IS, operating) with S2 (hypothetical no-IS); S3a/S3b future water reuse goes on top as alternatives. Q5 mixed: tannery hide preservation (b free) + waste tannery sludge to cement (c B pays A). Q9 = A (micro): besides the current network, the study explores the S3a/S3b water-reuse alternatives, whose effects stay within the cluster\'s plants.' + UNSTATED,
    case: {
      q1: 'B', decision_context: 'micro', q2: 'A', q3: { env: true, eco: false, soc: false }, q4: ['E'],
      flows: inSector('textile_leather', named(['b', 'Tannery hide preservation'], ['c', 'Tannery sludge to cement'])), q6a: 'textile_leather', q6b: 'TRL9', q7: 'B',
    },
  },
  {
    id: 'paulu_2022',
    short_ref: 'Paulu2022',
    label: '4. Paulu 2022 — Czech industry-wide (CZ, policy)',
    citation: 'Paulu et al. (2022)',
    description: 'National policy assessment, EU PEF + academic publication.',
    rationale: 'Q1=C because this is a pure POLICY assessment at national scale (Czech Republic CCP & C&DW management), not a specific exchange or eco-park. Q4=D+E is the canonical multi-select case: EU PEF/EF method (D activates CIR-05 PEF Circular Footprint Formula) AND academic publication (E full SI). Q7=C (interactions across the country). Q9 = structural: a national policy changes how much a market handles, the very example Table 1 gives for Situation B. The paper does not document the market screening D4.1 §4.3.4 asks for, so the tool configures Situation A with B as a sensitivity: the burden of proof is on the study. An analyst who documents the yearly quantities against the capacity the market replaces answers yes and gets B. With Q4 = D the CFF governs in A.' + UNSTATED,
    case: {
      q1: 'C', decision_context: 'structural', market_screening_documented: false, q2: 'B', q3: { env: true, eco: false, soc: false },
      q4: ['D', 'E'],
      flows: inSector('waste_valorization', named(['e', 'Construction and demolition waste (aggregated)'])), q6a: 'waste_valorization', q6b: 'TRL9', q7: 'C',
    },
  },
  {
    id: 'arce_bastias_2023',
    short_ref: 'ArceBastias2023',
    label: '5. Arce Bastias 2023 — Mendoza (AR, plastics)',
    citation: 'Arce Bastias et al. (2023)',
    description: '3-entity network, ex-post, three allocation methods tested.',
    rationale: '3-entity network (Madera Plástica Mendoza) = Q1=B. Q2=A (operational) because the paper analyses an existing network ex-post. Methodological exploration paper (tests 3 allocation methods) — the tool applies system expansion as default per the empirical 10/12 dominance; the user can engage expert-mode to compare full / partial (SPI) / system expansion as the authors did. Q0 = analysis, Q9 = C1 (no choice): the paper documents what an existing network delivers, with no alternative to explore; the three allocation methods are a methodological comparison, not options for the network. C1 models the credits by substitution on the average market mix.' + UNSTATED_BUT_Q0,
    case: {
      study_purpose: 'analysis', q1: 'B', decision_context: 'none', q2: 'A', q3: { env: true, eco: false, soc: false }, q4: ['E'],
      flows: inSector('plastics_packaging', flows('b', 'c')), q6a: 'plastics_packaging', q6b: 'TRL9', q7: 'A',
    },
  },
  {
    id: 'wiktor_2018',
    short_ref: 'Wiktor2018',
    label: '6. Wiktor 2018 — VA Syd Malmö (SE, wastewater)',
    citation: 'Wiktor & Johansson (2018)',
    description: '13 scenarios (1 baseline + 12 design alternatives).',
    rationale: 'Most extensive multi-scenario design in the sample: S0 baseline + 12 alternatives (4 design dimensions × combinations) = Q2=B (alternatives not yet built). Q6a wastewater_sludge_biofactories. Q6b is per-scenario: baseline = TRL9 but -EC scenarios require new mono-incineration boiler design at TRL 7-8. Q7=B (Malmö regional). LCC at 30 years discount 3.5% (Riksbanken) is the engine\'s default for European studies. Q9 = A (micro): design alternatives for one utility\'s sludge handling, with effects within the plants involved.' + UNSTATED,
    case: {
      q1: 'B', decision_context: 'micro', policy_objective: false, q2: 'B', q3: { env: true, eco: true, soc: false }, q4: ['E'],
      flows: inSector('wastewater_sludge_biofactories', flows('a', 'c', 'c')),
      q6a: 'wastewater_sludge_biofactories', q6b: 'TRL7-8', q7: 'B',
    },
  },
  {
    id: 'leiva_2025_escombreras',
    short_ref: 'Leiva2025_Escombreras',
    label: '7a. Leiva 2025 Escombreras — KNO3 optimisation (ES)',
    citation: 'Leiva et al. (2025)',
    description: 'Single-site exchange QSr + neighbours, ECO-only.',
    rationale: 'Single-site process optimisation between Quimica del Estroncio and 4 neighbouring industries (HCl, H2SO4, CO2, glycerine) = Q1=A specific exchange. Pure ECO Q3 (MFCA + CBA + TEA, NO LCA) — this paper validates the entire ECO-only branch including the LCC/MFCA/CBA/TEA sub-choice that the engine activates automatically when Q3=ECO-only. Q9 = A (micro): a process optimisation between neighbouring plants.' + UNSTATED,
    case: {
      q1: 'A', decision_context: 'micro', policy_objective: false, q2: 'B', q3: { env: false, eco: true, soc: false }, q4: ['E'],
      flows: flows('b', 'c'), q6a: 'chemicals_fertilizers', q6b: 'TRL9', q7: 'B',
    },
  },
  {
    id: 'leiva_2025_frovi',
    short_ref: 'Leiva2025_Frovi',
    label: '7b. Leiva 2025 Frövi — paper mill + greenhouse (SE)',
    citation: 'Leiva et al. (2025)',
    description: 'Multi-actor eco-park with WA3RM facilitator, CCU at TRL 7-8.',
    rationale: 'Multi-actor eco-park (paper mill + 10 ha greenhouse + facilitator WA3RM) = Q1=B. Q6b TRL 7-8 for the CCU scenario (carbon-capture from paper mill flue gas to greenhouse fertilisation is pre-commercial). Same ECO-only Q3 as Escombreras. Q9 = A (micro): one eco-park\'s carbon-capture option.' + UNSTATED,
    case: {
      q1: 'B', decision_context: 'micro', policy_objective: false, q2: 'B', q3: { env: false, eco: true, soc: false }, q4: ['E'],
      flows: flows('b', 'c'), q6a: 'pulp_paper', q6b: 'TRL7-8', q7: 'B',
    },
  },
  {
    id: 'danielsson_2018',
    short_ref: 'Danielsson2018',
    label: '8. Danielsson 2018 — Kalundborg (DK, 8-member)',
    citation: 'Danielsson et al. (2018)',
    description: 'Iconic IS network, public report (Q4 = B).',
    rationale: 'Kalundborg Symbiosis: an 8-member association running since 1972, the canonical multi-actor network (Q1 = B, long-standing: the reference is a modern counterfactual, D4.1 §11.2.2). Q9 = C1 (no choice): the study documents what the network delivered in 2015 and in two later snapshots (2018, 2019); none of them is an option to choose between, so no decision is supported (D4.1 Table 1, Situation C: "no decision being made"; §7.2.3 C1). The paper credits the displaced electricity with a marginal technology; C1 prescribes the average market mix, as Situation A does: a declared divergence between the example and the paper, not an argument for either situation (marginal data is the mark of Situation B, which needs a documented market screening). Q3 = ENV+ECO (CO2, water, energy, materials, M EUR savings). Q4 = B: a public report by the Symbiosis Center (external disclosure) documents the network\'s savings against its own counterfactual; it compares no product with a competing product, so there is no comparative assertion in the ISO 14044 sense and no review panel is required (D4.1 §15.3.4). A third party\'s claim that Kalundborg is a "superior model" is not this study\'s claim. Not E: a report, not a peer-reviewed article.' + UNSTATED_BUT_Q0,
    case: {
      study_purpose: 'analysis', q1: 'B', decision_context: 'none', policy_objective: false, q2: 'A', network_long_standing: true, q3: { env: true, eco: true, soc: false }, q4: ['B'],
      flows: named(['e', 'Kalundborg exchanges (aggregated)']), q6a: 'energy_utilities', q6b: 'TRL9', q7: 'B',
    },
  },
  {
    id: 'kerdlap_2024',
    short_ref: 'Kerdlap2022',
    label: '9. Kerdlap 2022 — fictional urban agri-food',
    // online 2022-01-24, print Int J LCA 29(8):1409-1429 (2024); D4.1 cites 2022 (I-18)
    citation: 'Kerdlap et al. (2022)',
    description:
      'Demonstrative 5-entity network in design phase (doi:10.1007/s11367-022-02024-1).',
    rationale: 'Fictional urban 5-entity agri-food network (soil farm + hydroponics + brewery + egg farm + fish farm) = Q1=B multi-actor. Q2=B because it\'s a methodological demonstration in design phase, not a real planned system. Q9 = A (micro): a demonstrative design at the scale of a few plants.' + UNSTATED,
    case: {
      q1: 'B', decision_context: 'micro', policy_objective: false, q2: 'B', q3: { env: true, eco: true, soc: false }, q4: ['E'],
      flows: inSector('agriculture_agrifood_biorefineries', flows('b', 'c')), q6a: 'agriculture_agrifood_biorefineries', q6b: 'TRL9', q7: 'A',
    },
  },
  {
    id: 'subramanian_2021',
    short_ref: 'Subramanian2021',
    label: '10. Subramanian 2021 — The Plant Chicago (USA)',
    citation: 'Subramanian et al. (2021)',
    description: 'Multi-tenant building, full LCSA (ENV+ECO+SOC).',
    rationale: 'The Plant Chicago: multi-tenant building (qualifies as Q1=B \'eco-park\' rather than Q1=A specific exchange). Q3 full LCSA (ENV+ECO+SOC). NOTE: the paper uses a CAPITAL-BASED 8-capitals framework for the social dimension (alternative to UNEP/SETAC + CIRCPACK which is the engine default) — to faithfully model this case the user must engage the advanced override \'alternative S-LCA framework: capital-based\'. This is not a tool gap; it is the legitimate role of expert mode. Q9 = A (micro): the exchanges of one building.' + UNSTATED,
    case: {
      q1: 'B', decision_context: 'micro', policy_objective: false, q2: 'B', q3: { env: true, eco: true, soc: true }, q4: ['E'],
      flows: flows('b', 'c'), q6a: 'multi_tenant_urban_building', q6b: 'TRL9', q7: 'A',
    },
  },
  {
    id: 'zhu_2013',
    short_ref: 'Zhu2013',
    label: '11. Zhu 2013 — generic 2-firm exchange (NL)',
    citation: 'Zhu (2013)',
    description: 'Design-phase, 19 scenarios.',
    rationale: 'Generic 2-firm exchange (TU Delft master thesis) in design phase = Q1=A, Q2=B. Most scenario-rich case in the sample (19 scenarios varying FU, transport distance, waste quality, prices, allocation). Q9 = A (micro): one exchange between two firms.' + UNSTATED,
    case: {
      q1: 'A', decision_context: 'micro', policy_objective: false, q2: 'B', q3: { env: true, eco: true, soc: false }, q4: ['E'],
      flows: flows('c'), q6a: 'multi_sector', q6b: 'TRL9', q7: 'A',
    },
  },
  {
    id: 'briassoulis_2023',
    short_ref: 'Briassoulis2023',
    label: '12. Briassoulis 2023 — bio-polymers framework (EU)',
    citation: 'Briassoulis et al. (2023)',
    description: 'Industry-wide propositional framework, full LCSA + TEA.',
    rationale: 'Industry-wide bio-polymer framework = Q1=C (sector-level). Propositional framework in design phase = Q2=B. Full LCSA with TEA addition (CAPEX, OPEX, NPV, ROI, payback). Q7 not applicable (n/a in WorkingDoc — multi-country EU framework, no specific geography). Q9 = structural (an industry-wide framework for a whole sector); the market screening is not documented: Situation A with B as a sensitivity, as for Paulu 2022.' + UNSTATED,
    case: {
      q1: 'C', decision_context: 'structural', market_screening_documented: false, policy_objective: true, q2: 'B', q3: { env: true, eco: true, soc: true }, q4: ['E'],
      flows: inSector('biobased_polymers', flows('b', 'c')), q6a: 'biobased_polymers', q6b: 'TRL9', q7: null,
    },
  },
]
