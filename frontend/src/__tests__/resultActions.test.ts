import { describe, expect, it } from 'vitest'

import { actionItems, answersFor } from '../pages/resultActions'
import type { Case } from '../types/api'

const CASE: Case = {
  q1: 'B',
  q2: 'B',
  q3: { env: true, eco: true, soc: false },
  q4: ['E'],
  q6a: 'wastewater_sludge_biofactories',
  q6b: 'TRL7-8',
  q7: 'B',
  flows: [{ id: 'f1', name: 'sludge', q5: 'a' }],
  sites: [],
  alternative_scenarios: [],
  advanced: {},
}

describe('answersFor', () => {
  it('resolves the questions a trigger refers to', () => {
    expect(answersFor('Q7 ∈ {B, C, D}', CASE)).toEqual([{ label: 'Q7', value: 'B' }])
  })

  it('renders Q3 as the list of active dimensions', () => {
    expect(answersFor('Q3 has ≥2 dims active', CASE)).toEqual([
      { label: 'Q3', value: 'env + eco' },
    ])
  })

  it('reports each question once, in order of appearance', () => {
    expect(answersFor('Q1=B and Q7 with Q1 again', CASE)).toEqual([
      { label: 'Q1', value: 'B' },
      { label: 'Q7', value: 'B' },
    ])
  })

  it('skips questions the case has not answered', () => {
    expect(answersFor('Q7 ∈ {B}', { ...CASE, q7: undefined })).toEqual([])
  })

  it('is empty for a missing trigger', () => {
    expect(answersFor(null, CASE)).toEqual([])
  })

  // CIR-01 also fires on Q2 = B since decision d42-93 (2026-12-03): the disjunction
  // cites Q2 only when it is B, never "Q2 = A" as a reason
  describe('the horizon trigger (CIR-01) and Q2', () => {
    const trigger = 'Q2 = B (exchanges not yet running) OR operating start in a future year OR Q6b < TRL7 OR analysis period or asset lifetime > 15y'
    const base: Case = { ...CASE, q6b: 'TRL9', operating_start: 'now' }

    it('cites Q2 = B when the exchanges do not take place yet', () => {
      expect(answersFor(trigger, base)).toEqual([{ label: 'Q2', value: 'B' }])
    })

    it('cites Q2 first and the Q8 answer that also fires', () => {
      expect(answersFor(trigger, { ...base, asset_lifetime_years: 30 })).toEqual([
        { label: 'Q2', value: 'B' },
        { label: 'Q8c', value: '30 y' },
      ])
    })

    it('never cites Q2 = A as a reason', () => {
      expect(answersFor(trigger, { ...base, q2: 'A', asset_lifetime_years: 30 })).toEqual([
        { label: 'Q8c', value: '30 y' },
      ])
    })

    it('does not cite an unanswered Q2', () => {
      expect(answersFor(trigger, { ...base, q2: undefined, asset_lifetime_years: 30 })).toEqual([
        { label: 'Q8c', value: '30 y' },
      ])
    })
  })
})

describe('actionItems', () => {
  it('orders blocks first, then obligations, then decisions', () => {
    const items = actionItems({
      ...CASE,
      blocked_by: ['block_C2_plus_E-LCC'],
      applicable_rules: [{ rule_id: 'B-05', statement: 'applies' }],
      cdp_flags: [
        { cdp_id: 'CDP-03', name: 'Trade-off', tension: null, severity: 'LOW', methods: [], resolution_at_l3: null },
      ],
    })
    expect(items.map((i) => i.kind)).toEqual(['block', 'obligation', 'decision'])
  })

  it('carries the triggered rule through to the card', () => {
    const [item] = actionItems({
      ...CASE,
      applicable_rules: [
        {
          rule_id: 'B-05',
          statement: 'Geographic spread requires explicit transport.',
          name: 'Geographic Spread Transport Coupling',
          trigger: 'Q7 ∈ {B, C, D}',
          fields: ['lca.transport.foreground', 'lcc.transport_costs'],
        },
      ],
    })
    expect(item.title).toBe('Geographic Spread Transport Coupling')
    expect(item.fields).toHaveLength(2)
    expect(item.answers).toEqual([{ label: 'Q7', value: 'B' }])
  })

  it('sorts decisions by severity', () => {
    const items = actionItems({
      ...CASE,
      cdp_flags: [
        { cdp_id: 'CDP-01', name: 'low', tension: null, severity: 'LOW', methods: [], resolution_at_l3: null },
        { cdp_id: 'CDP-02', name: 'high', tension: null, severity: 'HIGH', methods: [], resolution_at_l3: null },
      ],
    })
    expect(items.map((i) => i.code)).toEqual(['CDP-02', 'CDP-01'])
  })

  it('is empty for a null result', () => {
    expect(actionItems(null)).toEqual([])
  })

  it('carries the CDP resolution onto the card', () => {
    // "What to do next" used to state the tension and drop the answer:
    // resolution_at_l3 was rendered only inside the collapsed technical
    // panel, so the section that asks a question hid its own reply.
    const [item] = actionItems({
      ...CASE,
      cdp_flags: [
        {
          cdp_id: 'CDP-03',
          name: 'Displaced Products Divergence',
          tension: 'LCA/LCC system expansion may use different displaced products',
          severity: 'HIGH',
          methods: ['LCA', 'LCC'],
          resolution_at_l3: 'Consolidated 4-step decision tree per IR-15',
        },
      ],
    })
    expect(item.kind).toBe('decision')
    expect(item.resolution).toBe('Consolidated 4-step decision tree per IR-15')
  })

  it('leaves the resolution empty for obligations and blocks', () => {
    const items = actionItems({
      ...CASE,
      blocked_by: ['block_C2_plus_E-LCC'],
      applicable_rules: [{ rule_id: 'B-05', statement: 'applies' }],
    })
    expect(items.every((i) => i.resolution === null)).toBe(true)
  })
})
