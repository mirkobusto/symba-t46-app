import '@testing-library/jest-dom'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import i18n from '../i18n'
import TermsGate from '../components/TermsGate'
import LoginPage from '../pages/LoginPage'
import TermsPage from '../pages/TermsPage'
import { useAuthStore } from '../store/authStore'
import type { UserPublic } from '../types/auth'

const USER: UserPublic = {
  id: 'u1', email: 'a@b.eu', role: 'analyst', created_at: '2026-11-01T09:00:00',
  terms_accepted_at: '2026-12-03T10:00:00', terms_version: '2026-12-03', terms_current: true,
}

function reply(body: unknown, status = 200) {
  return vi.fn(() => Promise.resolve({
    ok: status < 400, status, statusText: 'x',
    json: () => Promise.resolve(body),
    text: () => Promise.resolve(JSON.stringify(body)),
  } as Response))
}

beforeEach(async () => {
  await i18n.changeLanguage('en')
})
afterEach(() => {
  vi.unstubAllGlobals()
  useAuthStore.getState().clearSession()
})

// ---------------------------------------------------------------------------
// Register tab
// ---------------------------------------------------------------------------

describe('Register tab: the terms box', () => {
  function renderRegister() {
    render(<MemoryRouter><LoginPage /></MemoryRouter>)
    fireEvent.click(screen.getByRole('tab', { name: 'Create account' }))
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'new@example.eu' } })
    fireEvent.change(screen.getByLabelText(/Password/), { target: { value: 'hunter2-strong' } })
  }
  const submitButton = () => screen.getAllByRole('button', { name: 'Create account' }).find((b) => b.getAttribute('type') === 'submit')!

  it('is unticked and required, with links to the privacy notice and the terms', () => {
    renderRegister()
    const box = screen.getByRole('checkbox')
    expect(box).not.toBeChecked()
    expect(box).toBeRequired()
    const label = box.closest('label')!
    expect(label).toHaveTextContent('I have read the privacy notice and accept the terms of use.')
    const privacy = [...label.querySelectorAll('a')].find((a) => a.getAttribute('href') === '/privacy')
    const terms = [...label.querySelectorAll('a')].find((a) => a.getAttribute('href') === '/terms')
    expect(privacy).toHaveTextContent('privacy notice')
    expect(terms).toHaveTextContent('terms of use')
    // opened in another tab, so the form keeps what was typed
    expect(privacy).toHaveAttribute('target', '_blank')
    expect(terms).toHaveAttribute('target', '_blank')
  })

  it('blocks the submit until the box is ticked, and nothing is sent', () => {
    const fetchMock = reply({})
    vi.stubGlobal('fetch', fetchMock)
    renderRegister()
    expect(submitButton()).toBeDisabled()
    fireEvent.submit(submitButton().closest('form')!)   // Enter in a field
    expect(screen.getByText(/tick the box to accept the terms of use/)).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('checkbox'))
    expect(submitButton()).toBeEnabled()
  })

  it('sends accept_terms: true once ticked, and keeps the form while the links are used', async () => {
    const fetchMock = reply({ access_token: 'tok', token_type: 'bearer', user: USER }, 201)
    vi.stubGlobal('fetch', fetchMock)
    renderRegister()
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(submitButton())
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1))
    const call = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
    expect(call[0]).toContain('/api/auth/register')
    expect(JSON.parse(call[1].body as string)).toEqual({ email: 'new@example.eu', password: 'hunter2-strong', accept_terms: true })
    await waitFor(() => expect(useAuthStore.getState().user?.terms_current).toBe(true))
  })

  it('shows the box on the Register tab only', () => {
    render(<MemoryRouter><LoginPage /></MemoryRouter>)
    expect(screen.queryByRole('checkbox')).toBeNull()
    fireEvent.click(screen.getByRole('tab', { name: 'Create account' }))
    expect(screen.getByRole('checkbox')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('tab', { name: 'Sign in' }))
    expect(screen.queryByRole('checkbox')).toBeNull()
  })

  it('says it in the interface language when the server refuses for the terms', async () => {
    await i18n.changeLanguage('it')
    vi.stubGlobal('fetch', reply({ detail: 'You must accept the terms of use and the privacy notice to create an account' }, 400))
    render(<MemoryRouter><LoginPage /></MemoryRouter>)
    fireEvent.click(screen.getByRole('tab', { name: 'Crea account' }))
    fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'new@example.eu' } })
    fireEvent.change(screen.getByLabelText(/Password/), { target: { value: 'hunter2-strong' } })
    fireEvent.click(screen.getByRole('checkbox'))
    fireEvent.click(screen.getAllByRole('button', { name: 'Crea account' }).find((b) => b.getAttribute('type') === 'submit')!)
    expect(await screen.findByText(/spunta la casella/)).toBeInTheDocument()
  })
})

// ---------------------------------------------------------------------------
// The blocking notice
// ---------------------------------------------------------------------------

describe('TermsGate', () => {
  function renderAt(path: string) {
    return render(<MemoryRouter initialEntries={[path]}><TermsGate /></MemoryRouter>)
  }
  const stale: UserPublic = { ...USER, terms_accepted_at: null, terms_version: null, terms_current: false }

  it('shows nothing to a visitor, nor to an account that accepted the current version', () => {
    renderAt('/')
    expect(screen.queryByRole('dialog')).toBeNull()
    useAuthStore.getState().setSession('tok', USER)
    renderAt('/cases')
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('does not block an account whose stored copy predates the field (until /me answers)', () => {
    const { terms_current: _drop, ...old } = USER
    void _drop
    useAuthStore.getState().setSession('tok', old as unknown as UserPublic)
    renderAt('/')
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('blocks a page for an account that has not accepted, with both links and both ways out', () => {
    useAuthStore.getState().setSession('tok', stale)
    renderAt('/cases')
    const dialog = screen.getByRole('dialog', { name: 'Terms of use and privacy notice' })
    expect(dialog).toHaveAttribute('aria-modal', 'true')
    expect(screen.getByRole('link', { name: 'privacy notice' })).toHaveAttribute('href', '/privacy')
    expect(screen.getByRole('link', { name: 'terms of use' })).toHaveAttribute('href', '/terms')
    expect(screen.getByRole('button', { name: 'I accept' })).toHaveFocus()
    expect(screen.getByRole('button', { name: 'Sign out' })).toBeInTheDocument()
  })

  it('stays out of /account too: whoever has not accepted can still download and delete', () => {
    useAuthStore.getState().setSession('tok', stale)
    renderAt('/account')
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it.each(['/privacy', '/terms'])('stays out of %s, where the texts are', (path) => {
    useAuthStore.getState().setSession('tok', stale)
    renderAt(path)
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('records the acceptance on the server and goes away', async () => {
    useAuthStore.getState().setSession('tok', stale)
    const fetchMock = reply(USER)
    vi.stubGlobal('fetch', fetchMock)
    renderAt('/cases')
    fireEvent.click(screen.getByRole('button', { name: 'I accept' }))
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull())
    const call = fetchMock.mock.calls[0] as unknown as [string, RequestInit]
    expect(call[0]).toContain('/api/auth/accept-terms')
    expect(call[1].method).toBe('POST')
    expect((call[1].headers as Record<string, string>).Authorization).toBe('Bearer tok')
    expect(useAuthStore.getState().user?.terms_current).toBe(true)
  })

  it('says so when the acceptance could not be recorded, and stays', async () => {
    useAuthStore.getState().setSession('tok', stale)
    vi.stubGlobal('fetch', reply({ detail: 'boom' }, 500))
    renderAt('/cases')
    fireEvent.click(screen.getByRole('button', { name: 'I accept' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('could not be recorded')
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(useAuthStore.getState().user?.terms_current).toBe(false)
  })

  it('signs out as the alternative', async () => {
    useAuthStore.getState().setSession('tok', stale)
    renderAt('/cases')
    fireEvent.click(screen.getByRole('button', { name: 'Sign out' }))
    await waitFor(() => expect(useAuthStore.getState().token).toBeNull())
    expect(screen.queryByRole('dialog')).toBeNull()
  })
})

// ---------------------------------------------------------------------------
// The page
// ---------------------------------------------------------------------------

describe('TermsPage (draft)', () => {
  function renderPage() {
    return render(<MemoryRouter><TermsPage /></MemoryRouter>)
  }

  it('says it is a draft and has the nine sections', () => {
    renderPage()
    expect(screen.getByRole('note')).toHaveTextContent(/DRAFT for legal review/)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(9)
    expect(document.body.textContent).toContain('Version: draft, 2026-12-03.')
  })

  it('covers what the tool is and is not, who sees what you save, and deleting the account', () => {
    renderPage()
    const text = document.body.textContent ?? ''
    for (const fact of [
      'does not compute environmental, cost or social results',
      'no warranty',
      'administrator of this deployment, who can read and change every case',
      'only when you turn sharing on',
      '"Prepared by"',
      '"My account"',
      'asked to read the new version',
    ]) {
      expect(text).toContain(fact)
    }
  })

  it('leaves what only the controller knows as placeholders instead of inventing it', () => {
    renderPage()
    expect((document.body.textContent ?? '').match(/\[PLACEHOLDER/g)?.length).toBeGreaterThanOrEqual(4)
  })

  it('names the controller, the contact and the applicable law', () => {
    renderPage()
    const text = document.body.textContent ?? ''
    for (const fact of ['ENCO S.r.l., Via Michelangelo Schipa 115, 80122 Napoli (Italy)', '05195140636',
      'info@enco-consulting.it', 'governed by Italian law']) {
      expect(text).toContain(fact)
    }
    expect(text).not.toContain('[PLACEHOLDER: contact]')
  })

  it('points the section on deleting the account to the My account page', () => {
    renderPage()
    expect(screen.getByRole('link', { name: 'My account' })).toHaveAttribute('href', '/account')
    expect(document.body.textContent).not.toMatch(/\]\(\//)
  })

  it('does the same in Italian, with the real label of the page', async () => {
    await i18n.changeLanguage('it')
    renderPage()
    expect(screen.getByRole('link', { name: 'Il mio account' })).toHaveAttribute('href', '/account')
    expect(document.body.textContent).toContain('legge italiana')
  })

  it('has an Italian version without placeholders in English', async () => {
    await i18n.changeLanguage('it')
    renderPage()
    expect(screen.getByRole('note')).toHaveTextContent(/BOZZA per revisione legale/)
    expect(document.body.textContent).toContain('[SEGNAPOSTO')
    expect(document.body.textContent).not.toContain('[PLACEHOLDER')
  })

  it.each(['fr', 'de', 'es'])('carries the English draft in %s with a note in the reader\'s language', async (lang) => {
    await i18n.changeLanguage(lang)
    renderPage()
    expect(screen.getAllByRole('note')).toHaveLength(2)
    expect(screen.getAllByRole('note')[0]).not.toHaveTextContent(/DRAFT/)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(9)
  })
})

// ---------------------------------------------------------------------------
// The account kept in the browser is refreshed at start-up
// ---------------------------------------------------------------------------

describe('SessionCheck', () => {
  it('replaces the stored account with the one /api/auth/me describes', async () => {
    const { default: SessionCheck } = await import('../components/SessionCheck')
    const old = { id: 'u1', email: 'a@b.eu', role: 'analyst', created_at: '2026-11-01T09:00:00' } as unknown as UserPublic
    useAuthStore.getState().setSession('tok', old)
    vi.stubGlobal('fetch', reply({ ...USER, terms_accepted_at: null, terms_version: null, terms_current: false }))
    render(<MemoryRouter><SessionCheck /></MemoryRouter>)
    await waitFor(() => expect(useAuthStore.getState().user?.terms_current).toBe(false))
    expect(useAuthStore.getState().token).toBe('tok')
  })
})
