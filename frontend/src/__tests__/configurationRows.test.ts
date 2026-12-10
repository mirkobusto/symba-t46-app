import { describe, expect, it } from 'vitest'

import i18n from '../i18n'
import de from '../i18n/locales/de'
import en from '../i18n/locales/en'
import es from '../i18n/locales/es'
import fr from '../i18n/locales/fr'
import itLocale from '../i18n/locales/it'
import { AUDIENCE_ROWS, configurationRows, obligationGroups } from '../pages/configurationRows'
import type { Case } from '../types/api'

// "Your configuration" on the result page (R5, 2026-10-18): translated rows
// built from the answers and the derived state, node text attached in English.
const t = (key: string, options?: Record<string, unknown>) => i18n.t(key, options ?? {}) as string

const BASE: Case = {
  q1: 'B', q2: 'B', q3: { env: true, eco: true, soc: false }, q4: [],
  q7: 'B', flows: [], sites: [],
  ilcd_situation: 'ILCD Situation A', lcc_type: 'C+E+S', slca_activation_state: 'deactivated',
  policy_objective: true, operating_start: 'future', operating_start_year: 2028,
  reference_market_region: 'Italy', reference_market_scope: 'national',
  comparison_goal: 'waste_treatment', dedicated_shared_assets: true,
  activated_nodes: ['lca_mc_21', 'lcc_hc_23'],
  lca: { 'reference_scenario.type': 'CNSRS: the business-as-usual (D4.1 §11.1)', functional_unit: 'FU (D4.1 §5.2.1)' },
  lcc: {},
}

describe('configurationRows', () => {
  it('says what the answers decided, with the reason', async () => {
    await i18n.changeLanguage('en')
    const rows = Object.fromEntries(configurationRows(BASE, t).map((r) => [r.key, r]))
    expect(Object.keys(rows)).toEqual(['lcc', 'slca', 'horizon', 'prospective', 'reference', 'multifunctionality', 'fu', 'regional', 'claim', 'shared'])
    expect(rows.claim.value).toBe('No comparative assertion disclosed to the public')
    expect(rows.slca.value).toBe('Not included')
    expect(rows.slca.why).toMatch(/Q3/)
    expect(rows.horizon.value).toMatch(/Future background/)
    expect(rows.horizon.why).toMatch(/2028/)
    expect(rows.reference.value).toMatch(/time horizon \(Current Non-Symbiotic Reference Scenario, CNSRS\).*market: Italy \(national\)/)
    expect(rows.reference.nodeText).toEqual(['CNSRS: the business-as-usual (D4.1 §11.1)'])
    expect(rows.fu.value).toMatch(/Input-based/)
  })

  it('leaves out what does not apply', async () => {
    await i18n.changeLanguage('en')
    const keys = configurationRows({ ...BASE, q3: { env: false, eco: false, soc: true },
      lcc_type: 'deactivated', slca_activation_state: 'active', dedicated_shared_assets: false, activated_nodes: [] }, t)
      .map((r) => r.key)
    expect(keys).toEqual(['slca', 'claim'])   // the public claim follows Q4 alone (lca_mc_36, IR-18)
  })
})

describe('configurationRows edge cases', () => {
  it('names scale-up and Pedigree for a single-method study (#214)', async () => {
    await i18n.changeLanguage('en')
    const eco = configurationRows({ ...BASE, q3: { env: false, eco: true, soc: false }, q6b: 'TRL7-8',
      lcc: { 'uncertainty.pedigree': 'Pedigree Matrix: five indicators' } }, t)
      .find((r) => r.key === 'prospective')!
    expect(eco.value).toBe('Data quality of every entry scored on the five Pedigree indicators')
    expect(eco.nodeText).toEqual(['Pedigree Matrix: five indicators'])
    const env = configurationRows({ ...BASE, q2: 'A', q3: { env: true, eco: false, soc: false }, q6b: 'TRL5-6',
      activated_nodes: ['lca_mc_20'] }, t).find((r) => r.key === 'prospective')!
    expect(env.value).toMatch(/^Lab or pilot data/)
    expect(env.why).toBe('the key technology is below TRL 7')
    const none = configurationRows({ ...BASE, q2: 'A', q6b: 'TRL9' }, t)
    expect(none.some((r) => r.key === 'prospective')).toBe(false)
  })

  it('strict reporting of one company uses no reference scenario for credits', async () => {
    await i18n.changeLanguage('en')
    const rows = configurationRows({ ...BASE, ilcd_situation: 'ILCD Situation C2', lcc_type: 'C-LCC' }, t)
    const reference = rows.find((r) => r.key === 'reference')!
    // LCA and costing: no LCA credits, but the costing keeps its avoided costs (P6-04, UX round 6)
    expect(reference.value).toMatch(/^Not used for LCA credits.*avoided costs/)
    expect(reference.why).toMatch(/allocation, no credit/)
    const lcaOnly = configurationRows({ ...BASE, q3: { env: true, eco: false, soc: false },
      ilcd_situation: 'ILCD Situation C2' }, t).find((r) => r.key === 'reference')!
    expect(lcaOnly.value).toMatch(/^Not used for credits.*only for comparison$/)
    const costOnly = configurationRows({ ...BASE, q3: { env: false, eco: true, soc: false },
      ilcd_situation: 'ILCD Situation C2', lcc_type: 'C-LCC' }, t).find((r) => r.key === 'reference')!
    expect(costOnly.value).toMatch(/^What the company would do without the exchange/)
    expect(costOnly.why).toMatch(/avoided costs of its own account/)
    expect(rows.find((r) => r.key === 'lcc')!.why).toMatch(/one company/)
  })

  it('Q4 = D without C still names the panel review (lca_mc_36)', async () => {
    await i18n.changeLanguage('en')
    const claim = configurationRows({ ...BASE, q4: ['D'], review: { scope: 'Independent panel review' } }, t)
      .find((r) => r.key === 'claim')!
    // one verb for Q4 = D: recommended (P6-20, UX round 6)
    expect(claim.value).toMatch(/EU policy alignment.*panel of at least three experts is recommended/)
    expect(claim.why).toMatch(/Q4 = D/)
    expect(claim.nodeText).toEqual(['Independent panel review'])
  })

  it('an economic-only study still shows the reference scenario it shares with the LCC', async () => {
    await i18n.changeLanguage('en')
    const keys = configurationRows({ ...BASE, q3: { env: false, eco: true, soc: false }, lcc_type: 'C+N' }, t)
      .map((r) => r.key)
    expect(keys).toContain('reference')
    // a costing without LCA keeps its functional equivalent and the cost of each flow (UX round 4, P2-08)
    expect(keys).toContain('fu')
  })

  it('an ex-ante study (Q2 = B) says why it takes a future background even in the present year', async () => {
    await i18n.changeLanguage('en')
    // decision d42-93 (2026-12-03): exchanges that do not take place yet, mature technology,
    // operation now, short horizon: the future background is the study's, not Q8's or Q6b's
    const exAnte: Case = { ...BASE, q2: 'B', q6b: 'TRL9', operating_start: 'now', operating_start_year: undefined,
      analysis_period_years: 10, asset_lifetime_years: 10, activated_nodes: ['lca_mc_21', 'lcc_hc_23'] }
    const horizon = configurationRows(exAnte, t).find((r) => r.key === 'horizon')!
    expect(horizon.value).toMatch(/Future background/)
    expect(horizon.why).toBe('the exchanges do not take place yet: an ex-ante study takes a future background in LCA and LCC (D4.1 §12.3.2, D4.2 §9.3)')
    // with a long asset lifetime as well, the exchanges come first and the lifetime is no "lifetime only" case
    const both = configurationRows({ ...exAnte, analysis_period_years: undefined, asset_lifetime_years: 30 }, t)
      .find((r) => r.key === 'horizon')!
    expect(both.why).toMatch(/^the exchanges do not take place yet.*; the assets last 30 years, more than 15$/)
    expect(both.why).not.toMatch(/even though the study describes the present year/)
    // the same lifetime on an ex-post study (Q2 = A) is still the "lifetime only" case
    const exPost = configurationRows({ ...exAnte, q2: 'A', analysis_period_years: undefined, asset_lifetime_years: 30 }, t)
      .find((r) => r.key === 'horizon')!
    expect(exPost.why).toMatch(/even though the study describes the present year/)
    expect(exPost.why).not.toMatch(/exchanges do not take place yet/)
    // Q2 unanswered adds no ex-ante reason
    const unanswered = configurationRows({ ...exAnte, q2: undefined, analysis_period_years: undefined, asset_lifetime_years: 30 }, t)
      .find((r) => r.key === 'horizon')!
    expect(unanswered.why).not.toMatch(/exchanges do not take place yet/)
  })

  it('the guided reading of the ex-ante reason has no deliverable citations or question codes', async () => {
    await i18n.changeLanguage('en')
    const exAnte: Case = { ...BASE, q2: 'B', q6b: 'TRL9', operating_start: 'now', operating_start_year: undefined,
      analysis_period_years: 10, asset_lifetime_years: 10, activated_nodes: ['lca_mc_21', 'lcc_hc_23'] }
    const why = configurationRows(exAnte, t, { guided: true }).find((r) => r.key === 'horizon')!.why!
    expect(why).toMatch(/the exchanges do not take place yet, so the study looks ahead/)
    expect(why).not.toMatch(/D4\.[12]|Q\d/)
  })

  it('an unanswered Q10 says the costing was read off Q1', async () => {
    await i18n.changeLanguage('en')
    const rows = configurationRows({ ...BASE, policy_objective: null, lcc_type: 'C+E' }, t)
    expect(rows.find((r) => r.key === 'lcc')!.why).toMatch(/read off Q1/)
  })
})

describe('functional equivalent of a costing without LCA (D4.2 §3.1)', () => {
  const costOnly: Case = { ...BASE, q3: { env: false, eco: true, soc: false }, lcc_type: 'C+N' }
  const fu = (kase: Case, opts: { audience?: string; guided?: boolean } = {}) =>
    configurationRows(kase, t, opts).find((r) => r.key === 'fu')!.value

  it.each([
    ['waste_treatment', /^Input-based/],
    ['product_substitution', /^Output-based/],
    ['co_primary', /^A system of functional units/],
    [null, /^The portfolio of functions/],
  ] as const)('follows Q11 as the LCA row does: %s', async (comparison_goal, start) => {
    await i18n.changeLanguage('en')
    expect(fu({ ...costOnly, comparison_goal })).toMatch(start)
  })

  it('keeps product substitution and co-primary apart in guided mode and for the end user', async () => {
    await i18n.changeLanguage('en')
    const product: Case = { ...costOnly, comparison_goal: 'product_substitution' }
    const both: Case = { ...costOnly, comparison_goal: 'co_primary' }
    expect(fu(product, { guided: true })).toBe(en.result.configPlain.fuLcc_product_substitution)
    expect(fu(both, { guided: true })).toBe(en.result.configPlain.fuLcc_co_primary)
    expect(fu(product, { audience: 'end-user' })).toBe(en.result.config.values.endUser.fuLcc_product_substitution)
    expect(fu(both, { audience: 'end-user' })).toBe(en.result.config.values.endUser.fuLcc_co_primary)
  })

  it.each([['en', en], ['it', itLocale], ['fr', fr], ['de', de], ['es', es]])(
    '%s asks no dual unit', (_, locale) => {
      const { details } = locale.questionnaire.q11
      expect(details).toContain('D4.2 §3.1')
      expect(details).toContain('§5.3.2')
      expect(details).not.toMatch(/\b(dual|doppia|double|doppelte|doble)\b/i)
      expect(JSON.stringify(locale.result)).not.toContain('fuLcc_dual')
    })
})

describe('AUDIENCE_ROWS', () => {
  it('names only rows the builder knows', async () => {
    await i18n.changeLanguage('en')
    const kase: Case = { ...BASE, q3: { env: true, eco: true, soc: true }, q4: ['C'],
      slca_activation_state: 'active',
      sector_rules: [{ chapter_key: 'agrifood', chapter: '§20 Agri-Food and Biorefineries', activated_by: [{ kind: 'flow', name: 'x' }],
        id: 'p2_agrifood_03', group: 'g', strength: 'must', applies_when: null, statement: '', source: '', lines: '' }] } as Case
    // each audience view asks the builder for its own rows (the community rows exist only there)
    for (const [audience, rows] of Object.entries(AUDIENCE_ROWS)) {
      const keys = new Set(configurationRows(kase, t, { audience }).map((r) => r.key))
      for (const key of rows) expect(keys.has(key), `${audience}: ${key}`).toBe(true)
    }
  })
})

describe('obligationGroups', () => {
  it('counts the obligations by rule family, in the order of the rule table', () => {
    const rules = ['IR-01', 'B-02', 'IR-07', 'CIR-02', 'FU-01'].map((rule_id) => ({ rule_id, statement: '' }))
    expect(obligationGroups(rules)).toEqual([
      { family: 'IR', count: 2 }, { family: 'CIR', count: 1 }, { family: 'FU', count: 1 }, { family: 'B', count: 1 },
    ])
  })

  // decided by Fable on the UX round of 2026-11-03 (P2-01)
  it('says how multifunctionality is resolved, and where the PEF CFF stands', async () => {
    await i18n.changeLanguage('en')
    const multi = (kase: Case) => configurationRows(kase, t).find((r) => r.key === 'multifunctionality')!.value
    // the T4.6 choice is declared in the row (P6-07, UX round 6)
    expect(multi({ ...BASE, ilcd_situation: 'ILCD Situation B', q4: ['D'] })).toMatch(
      /^Consequential: substitution against the marginal technology; .*run as a sensitivity: a T4\.6 choice/)
    expect(multi({ ...BASE, ilcd_situation: 'ILCD Situation A', q4: ['D'] })).toMatch(/^PEF Circular Footprint Formula/)
    expect(multi({ ...BASE, ilcd_situation: 'ILCD Situation C2', q4: ['D'] })).toMatch(/^Allocation.*CFF is not applied: one company's account/)
    expect(multi({ ...BASE, ilcd_situation: 'ILCD Situation A', q4: [] })).toMatch(/^Substitution .*quality factor Q$/)
  })
})
