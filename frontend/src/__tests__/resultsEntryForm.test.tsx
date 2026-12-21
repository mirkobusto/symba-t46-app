// Manual entry of the results of a study for a saved case (ResultsEntryForm and the
// "Add results" button on the stakeholder report). The figures are calculated outside
// the tool; this form is where they are typed in. Rule IR-04: no total across dimensions.

import '@testing-library/jest-dom'
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import ResultsEntryForm from '../components/ResultsEntryForm'
import i18n from '../i18n'
import StakeholderReportPage from '../pages/StakeholderReportPage'
import { ApiError, fetchScoring, putScoring } from '../services/api'
import { useAuthStore } from '../store/authStore'
import { useCaseStore } from '../store/caseStore'
import { useToastStore } from '../store/toastStore'
import type { Case } from '../types/api'
import type { ScoringIndicator, ScoringPayload } from '../types/scoring'

vi.mock('../services/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../services/api')>()
  return { ...actual, putScoring: vi.fn(), fetchScoring: vi.fn() }
})

const health = vi.hoisted(() => ({ anonymousSave: false as boolean | null }))
vi.mock('../hooks/useHealth', () => ({
  useHealth: () => ({ status: 'ok', version: null, anonymousSave: health.anonymousSave }),
}))

const putScoringMock = vi.mocked(putScoring)
const fetchScoringMock = vi.mocked(fetchScoring)

const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/

const GWP: ScoringIndicator = {
  id: 'env.gwp',
  label_en: 'Global warming',
  dimension: 'env',
  value: 12.5,
  unit: 'kg CO2-eq / FU',
  scale_min: 0,
  scale_max: 100,
  interpretation_en: 'Lower is better',
  source_ref: 'SimaPro 9.5',
}

const NPV: ScoringIndicator = {
  id: 'eco.npv',
  label_en: 'Net present value',
  dimension: 'eco',
  value: 2350000,
  unit: 'EUR',
  scale_min: null,
  scale_max: null,
  interpretation_en: null,
  source_ref: null,
}

const INITIAL: ScoringPayload = {
  case_id: 'case-1',
  source: 'CIRCE',
  schema_version: '1.0-draft',
  computed_at: '2026-06-01T10:00:00Z',
  indicators: [GWP, NPV],
  notes: 'partial: social pending',
}

const ECO_ONLY: Case = {
  q1: 'B', q2: 'A', q3: { env: false, eco: true, soc: false }, q4: [], flows: [], sites: [],
  ilcd_situation: 'ILCD Situation A', lcc_type: 'C+N', slca_activation_state: 'deactivated',
  policy_objective: false, activated_nodes: [], lca: {}, lcc: {},
}

beforeEach(async () => {
  await i18n.changeLanguage('en')
  putScoringMock.mockReset()
  fetchScoringMock.mockReset()
  health.anonymousSave = false
})

afterEach(() => {
  useToastStore.setState({ toasts: [] })
  useAuthStore.getState().clearSession()
  useCaseStore.getState().reset()
})

function rows() {
  return screen.queryAllByRole('group')
}

function fill(row: HTMLElement, fields: Partial<Record<string, string>>) {
  for (const [label, value] of Object.entries(fields)) {
    fireEvent.change(within(row).getByLabelText(label), { target: { value } })
  }
}

function renderForm(initial: ScoringPayload | null = null) {
  const onSaved = vi.fn()
  const onCancel = vi.fn()
  render(<ResultsEntryForm caseId="case-1" initial={initial} onSaved={onSaved} onCancel={onCancel} />)
  return { onSaved, onCancel }
}

const save = () => fireEvent.click(screen.getByRole('button', { name: 'Save' }))

describe('ResultsEntryForm: rows', () => {
  it('starts with one empty row when nothing is saved yet', () => {
    renderForm(null)
    expect(rows()).toHaveLength(1)
    const [row] = rows()
    expect(within(row).getByLabelText('Dimension')).toHaveValue('')
    expect(within(row).getByRole('option', { name: 'Choose…' })).toBeInTheDocument()
    expect(within(row).getByLabelText('Indicator name')).toHaveValue('')
    expect(within(row).getByLabelText('Value')).toHaveValue('')
  })

  it('starts with one empty row when the saved payload has no indicators', () => {
    renderForm({ ...INITIAL, indicators: [] })
    expect(rows()).toHaveLength(1)
  })

  it('shows what the case already has', () => {
    renderForm(INITIAL)
    expect(rows()).toHaveLength(2)
    const [first, second] = rows()
    expect(within(first).getByLabelText('Dimension')).toHaveValue('env')
    expect(within(first).getByLabelText('Indicator name')).toHaveValue('Global warming')
    expect(within(first).getByLabelText('Value')).toHaveValue('12.5')
    expect(within(first).getByLabelText('Unit')).toHaveValue('kg CO2-eq / FU')
    expect(within(first).getByLabelText('Short explanation')).toHaveValue('Lower is better')
    expect(within(first).getByLabelText('Software or source')).toHaveValue('SimaPro 9.5')
    expect(within(second).getByLabelText('Dimension')).toHaveValue('eco')
    expect(within(second).getByLabelText('Unit')).toHaveValue('EUR')
    expect(within(second).getByLabelText('Short explanation')).toHaveValue('')
  })

  it('adds a row with "Add indicator" and takes one away with "Remove"', () => {
    renderForm(INITIAL)
    fireEvent.click(screen.getByRole('button', { name: 'Add indicator' }))
    expect(rows()).toHaveLength(3)
    expect(within(rows()[2]).getByLabelText('Indicator name')).toHaveValue('')
    fireEvent.click(within(rows()[0]).getByRole('button', { name: 'Remove' }))
    expect(rows()).toHaveLength(2)
    // the first row is gone, the others keep what they had
    expect(within(rows()[0]).getByLabelText('Indicator name')).toHaveValue('Net present value')
  })

  it('says in words that each dimension stands on its own', () => {
    renderForm(null)
    expect(screen.getByText(/never adds them into a single score/)).toBeInTheDocument()
    expect(screen.queryByText(/total|overall/i)).toBeNull()
  })

  it('Cancel calls onCancel and sends nothing', () => {
    const { onCancel } = renderForm(INITIAL)
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(onCancel).toHaveBeenCalledTimes(1)
    expect(putScoringMock).not.toHaveBeenCalled()
  })
})

describe('ResultsEntryForm: checks before saving', () => {
  it('asks for the name, the dimension and the value, and sends nothing', () => {
    renderForm(null)
    save()
    expect(screen.getByText('Enter the name of the indicator.')).toBeInTheDocument()
    expect(screen.getByText('Choose a dimension.')).toBeInTheDocument()
    expect(screen.getByText('Enter a number (for example 12.5).')).toBeInTheDocument()
    expect(within(rows()[0]).getByLabelText('Indicator name')).toHaveAttribute('aria-invalid', 'true')
    expect(putScoringMock).not.toHaveBeenCalled()
  })

  it.each(['abc', '12abc', '1,2,3', '1,234.5', 'Infinity', '0x10', '1e999', ' '])(
    'does not take "%s" for a number', (text) => {
      renderForm(null)
      fill(rows()[0], { Dimension: 'env', 'Indicator name': 'Climate change', Value: text })
      save()
      expect(screen.getByText('Enter a number (for example 12.5).')).toBeInTheDocument()
      expect(screen.queryByText('Enter the name of the indicator.')).toBeNull()
      expect(screen.queryByText('Choose a dimension.')).toBeNull()
      expect(putScoringMock).not.toHaveBeenCalled()
    })

  it('clears an error once the field is edited', () => {
    renderForm(null)
    save()
    fill(rows()[0], { 'Indicator name': 'Climate change' })
    expect(screen.queryByText('Enter the name of the indicator.')).toBeNull()
    expect(screen.getByText('Choose a dimension.')).toBeInTheDocument()
  })

  it('does not save an empty list', () => {
    renderForm(INITIAL)
    fireEvent.click(within(rows()[0]).getByRole('button', { name: 'Remove' }))
    fireEvent.click(within(rows()[0]).getByRole('button', { name: 'Remove' }))
    expect(rows()).toHaveLength(0)
    save()
    expect(screen.getByText('Add at least one indicator.')).toBeInTheDocument()
    expect(putScoringMock).not.toHaveBeenCalled()
  })

  it.each([['0,85', 0.85], ['0.85', 0.85], [' 12 ', 12], ['-3,5', -3.5], ['1e3', 1000], ['.5', 0.5], ['0', 0]])(
    'reads "%s" as %s', async (text, expected) => {
      putScoringMock.mockImplementation((_id, p) => Promise.resolve(p))
      renderForm(null)
      fill(rows()[0], { Dimension: 'eco', 'Indicator name': 'Cost', Value: text })
      save()
      await waitFor(() => expect(putScoringMock).toHaveBeenCalledTimes(1))
      expect(putScoringMock.mock.calls[0][1].indicators[0].value).toBe(expected)
    })
})

describe('ResultsEntryForm: saving', () => {
  it('sends the exact payload, keeps what the rows already had, and reports back', async () => {
    putScoringMock.mockImplementation((_id, p) => Promise.resolve({ ...p, source: 'echoed' }))
    const { onSaved } = renderForm(INITIAL)

    // an edit to an existing row: only the edited fields change
    fill(rows()[0], { Value: '13,25', 'Software or source': 'openLCA 2.1' })
    // two new rows: the second collides with the first on the id
    fireEvent.click(screen.getByRole('button', { name: 'Add indicator' }))
    fill(rows()[2], {
      Dimension: 'env', 'Indicator name': ' Climate change ', Value: '0,85',
      Unit: ' kg CO2-eq ', 'Short explanation': 'Per tonne treated', 'Software or source': 'SimaPro 9.6',
    })
    fireEvent.click(screen.getByRole('button', { name: 'Add indicator' }))
    fill(rows()[3], { Dimension: 'env', 'Indicator name': 'Climate change', Value: '1' })
    fireEvent.click(screen.getByRole('button', { name: 'Add indicator' }))
    fill(rows()[4], { Dimension: 'soc', 'Indicator name': '***', Value: '7' })

    save()
    await waitFor(() => expect(onSaved).toHaveBeenCalledTimes(1))

    expect(putScoringMock).toHaveBeenCalledTimes(1)
    const [caseId, payload] = putScoringMock.mock.calls[0]
    expect(caseId).toBe('case-1')
    expect(payload.computed_at).toMatch(ISO)
    expect(payload).toEqual({
      case_id: 'case-1',
      source: 'manual entry',
      schema_version: '1.0-draft',
      computed_at: payload.computed_at,
      notes: 'partial: social pending',
      indicators: [
        { ...GWP, value: 13.25, source_ref: 'openLCA 2.1' },
        NPV,
        {
          id: 'env.climate_change', label_en: 'Climate change', dimension: 'env', value: 0.85,
          unit: 'kg CO2-eq', scale_min: null, scale_max: null,
          interpretation_en: 'Per tonne treated', source_ref: 'SimaPro 9.6',
        },
        {
          id: 'env.climate_change_2', label_en: 'Climate change', dimension: 'env', value: 1,
          unit: null, scale_min: null, scale_max: null, interpretation_en: null, source_ref: null,
        },
        {
          id: 'soc.indicator', label_en: '***', dimension: 'soc', value: 7,
          unit: null, scale_min: null, scale_max: null, interpretation_en: null, source_ref: null,
        },
      ],
    })
    // nothing adds the dimensions into one figure
    expect(Object.keys(payload).sort()).toEqual(
      ['case_id', 'computed_at', 'indicators', 'notes', 'schema_version', 'source'])

    // what the server answered is what the page gets, and the user is told
    expect(onSaved.mock.calls[0][0]).toMatchObject({ source: 'echoed', case_id: 'case-1' })
    expect(useToastStore.getState().toasts.map((x) => x.message)).toContain('Results saved.')
  })

  it('gives a new row an id that does not clash with an existing one', async () => {
    putScoringMock.mockImplementation((_id, p) => Promise.resolve(p))
    renderForm({ ...INITIAL, indicators: [{ ...GWP, id: 'env.climate_change' }] })
    fireEvent.click(screen.getByRole('button', { name: 'Add indicator' }))
    fill(rows()[1], { Dimension: 'env', 'Indicator name': 'Climate Change', Value: '2' })
    save()
    await waitFor(() => expect(putScoringMock).toHaveBeenCalledTimes(1))
    expect(putScoringMock.mock.calls[0][1].indicators.map((i) => i.id)).toEqual(['env.climate_change', 'env.climate_change_2'])
  })

  it('has no notes to keep when nothing was saved before', async () => {
    putScoringMock.mockImplementation((_id, p) => Promise.resolve(p))
    renderForm(null)
    fill(rows()[0], { Dimension: 'eco', 'Indicator name': 'Payback', Value: '6.2', Unit: 'years' })
    save()
    await waitFor(() => expect(putScoringMock).toHaveBeenCalledTimes(1))
    expect(putScoringMock.mock.calls[0][1]).toMatchObject({ notes: null, source: 'manual entry' })
  })

  it('keeps Save disabled while the request is on its way', async () => {
    let finish: (p: ScoringPayload) => void = () => {}
    putScoringMock.mockReturnValue(new Promise<ScoringPayload>((resolve) => { finish = resolve }))
    const { onSaved } = renderForm(INITIAL)
    save()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled())
    save()
    expect(putScoringMock).toHaveBeenCalledTimes(1)
    await act(async () => { finish(INITIAL) })
    expect(onSaved).toHaveBeenCalledTimes(1)
    expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled()
  })
})

describe('ResultsEntryForm: when the server refuses', () => {
  it.each([
    [403, 'Only the owner of this case can change its results.'],
    [404, 'This case is no longer saved on the server: save it again, then add the results.'],
    [500, 'The results could not be saved. Check the connection and try again.'],
  ])('answer %s', async (status, message) => {
    putScoringMock.mockRejectedValue(new ApiError(status, 'server words'))
    const { onSaved } = renderForm(INITIAL)
    save()
    expect(await screen.findByRole('alert')).toHaveTextContent(message)
    expect(screen.queryByText('server words')).toBeNull()
    expect(onSaved).not.toHaveBeenCalled()
    // the person can try again
    expect(screen.getByRole('button', { name: 'Save' })).toBeEnabled()
  })

  it('says the same when the server cannot be reached', async () => {
    putScoringMock.mockRejectedValue(new TypeError('Failed to fetch'))
    renderForm(INITIAL)
    save()
    expect(await screen.findByRole('alert')).toHaveTextContent('The results could not be saved.')
  })

  it('speaks the language of the page', async () => {
    await i18n.changeLanguage('it')
    putScoringMock.mockRejectedValue(new ApiError(403, 'Not allowed'))
    renderForm(INITIAL)
    fireEvent.click(screen.getByRole('button', { name: 'Salva' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Solo chi ha creato questo caso può modificarne i risultati.')
  })
})

describe('StakeholderReportPage: "Add results"', () => {
  function renderPage() {
    return render(
      <MemoryRouter initialEntries={['/stakeholder-report']}><StakeholderReportPage /></MemoryRouter>,
    )
  }
  const loaded = () => waitFor(() => expect(screen.queryByText('Loading scoring data…')).toBeNull())

  it('is offered for a saved case to someone signed in', async () => {
    fetchScoringMock.mockRejectedValue(new ApiError(404, 'not found'))
    useCaseStore.setState({ serverCaseId: 'case-1', result: ECO_ONLY })
    useAuthStore.setState({ token: 'a-token' })
    renderPage()
    await loaded()
    expect(screen.getByRole('button', { name: 'Add results' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Edit results' })).toBeNull()
    expect(screen.queryByRole('heading', { name: 'Results' })).toBeNull()
  })

  it('is not offered while the saved results are still being fetched', () => {
    fetchScoringMock.mockReturnValue(new Promise(() => {}))
    useCaseStore.setState({ serverCaseId: 'case-1', result: ECO_ONLY })
    useAuthStore.setState({ token: 'a-token' })
    renderPage()
    expect(screen.getByText('Loading scoring data…')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /results$/ })).toBeNull()
  })

  it.each([
    ['a server error', new ApiError(500, 'boom')],
    ['no connection', new TypeError('Failed to fetch')],
  ])('is not offered when the saved results could not be fetched (%s): a save would replace what the page never saw', async (_what, failure) => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})
    fetchScoringMock.mockRejectedValue(failure)
    useCaseStore.setState({ serverCaseId: 'case-1', result: ECO_ONLY })
    useAuthStore.setState({ token: 'a-token' })
    renderPage()
    await loaded()
    expect(screen.queryByRole('button', { name: /results$/ })).toBeNull()
    warn.mockRestore()
  })

  it('is not offered for a case that is not saved', async () => {
    useCaseStore.setState({ serverCaseId: null, result: ECO_ONLY })
    useAuthStore.setState({ token: 'a-token' })
    renderPage()
    await loaded()
    expect(screen.queryByRole('button', { name: 'Add results' })).toBeNull()
    expect(fetchScoringMock).not.toHaveBeenCalled()
  })

  it('is not offered to someone not signed in when the server does not save for visitors', async () => {
    fetchScoringMock.mockRejectedValue(new ApiError(404, 'not found'))
    useCaseStore.setState({ serverCaseId: 'case-1', result: ECO_ONLY })
    renderPage()
    await loaded()
    expect(screen.queryByRole('button', { name: 'Add results' })).toBeNull()
  })

  it('is offered to a visitor when the server saves for visitors', async () => {
    fetchScoringMock.mockRejectedValue(new ApiError(404, 'not found'))
    health.anonymousSave = true
    useCaseStore.setState({ serverCaseId: 'case-1', result: ECO_ONLY })
    renderPage()
    await loaded()
    expect(screen.getByRole('button', { name: 'Add results' })).toBeInTheDocument()
  })

  it('opens the form, puts the saved results on screen and goes back to "Edit results"', async () => {
    fetchScoringMock.mockRejectedValue(new ApiError(404, 'not found'))
    putScoringMock.mockImplementation((_id, p) => Promise.resolve(p))
    useCaseStore.setState({ serverCaseId: 'case-1', result: ECO_ONLY })
    useAuthStore.setState({ token: 'a-token' })
    renderPage()
    await loaded()

    fireEvent.click(screen.getByRole('button', { name: 'Add results' }))
    // the button gives way to the form, which sits above the tabs
    expect(screen.queryByRole('button', { name: 'Add results' })).toBeNull()
    expect(rows()).toHaveLength(1)

    fill(rows()[0], { Dimension: 'eco', 'Indicator name': 'Net present value', Value: '2350000', Unit: 'EUR' })
    save()

    expect(await screen.findByText('Net present value')).toBeInTheDocument()
    expect(rows()).toHaveLength(0)
    expect(putScoringMock).toHaveBeenCalledWith('case-1', expect.objectContaining({ source: 'manual entry' }))
    expect(screen.getByRole('button', { name: 'Edit results' })).toBeInTheDocument()
  })

  it('opens "Edit results" on what is saved, and Cancel closes it without sending', async () => {
    fetchScoringMock.mockResolvedValue(INITIAL)
    useCaseStore.setState({ serverCaseId: 'case-1', result: ECO_ONLY })
    useAuthStore.setState({ token: 'a-token' })
    renderPage()
    fireEvent.click(await screen.findByRole('button', { name: 'Edit results' }))
    expect(rows()).toHaveLength(2)
    expect(within(rows()[0]).getByLabelText('Indicator name')).toHaveValue('Global warming')
    fireEvent.click(screen.getByRole('button', { name: 'Cancel' }))
    expect(rows()).toHaveLength(0)
    expect(screen.getByRole('button', { name: 'Edit results' })).toBeInTheDocument()
    expect(putScoringMock).not.toHaveBeenCalled()
  })
})
