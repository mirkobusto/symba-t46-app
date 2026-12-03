import '@testing-library/jest-dom'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import i18n from '../i18n'
import TermsGate from '../components/TermsGate'
import AccountPage from '../pages/AccountPage'
import { accountExportFilename } from '../pages/accountFilename'
import { authDeleteAccount } from '../services/api'
import { useAuthStore } from '../store/authStore'
import { useCaseStore } from '../store/caseStore'
import { useToastStore } from '../store/toastStore'

// "My account": the account, "Download my data", "Delete my account" (GDPR access,
// portability, erasure). The delete call must not sign the user out on a wrong
// password: the server answers that with a 401 too.

const USER = {
  id: 'u1', email: 'alice@example.eu', role: 'analyst', created_at: '2026-11-09T10:30:00',
  terms_accepted_at: '2026-12-03T09:00:00', terms_version: '2026-12-03', terms_current: true,
}

interface Reply { status: number; body?: unknown; blob?: Blob }

function reply({ status, body, blob }: Reply): Response {
  const text = body === undefined ? '' : JSON.stringify(body)
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: 'x',
    json: () => Promise.resolve(body),
    text: () => Promise.resolve(text),
    blob: () => Promise.resolve(blob ?? new Blob([text])),
  } as Response
}

/** fetch stub: the replies per "METHOD path"; every call is recorded. */
function stubApi(replies: Record<string, Reply>) {
  const fetchMock = vi.fn((url: string, init?: RequestInit) => {
    const path = String(url).replace(/^https?:\/\/[^/]+/, '').split('?')[0]
    const key = `${init?.method ?? 'GET'} ${path}`
    const r = replies[key]
    if (!r) throw new Error(`unexpected request: ${key}`)
    return Promise.resolve(reply(r))
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

function callsTo(fetchMock: ReturnType<typeof stubApi>, method: string, path: string) {
  return fetchMock.mock.calls.filter(([url, init]) =>
    String(url).endsWith(path) && ((init as RequestInit | undefined)?.method ?? 'GET') === method)
}

function renderPage() {
  return render(
    <MemoryRouter initialEntries={['/account']}>
      <Routes>
        <Route path="/account" element={<AccountPage />} />
        <Route path="/" element={<p>home page</p>} />
        <Route path="/login" element={<p>login page</p>} />
      </Routes>
    </MemoryRouter>,
  )
}

function signIn(role = 'analyst') {
  useAuthStore.getState().setSession('tok', { ...USER, role })
}

const SUMMARY = { 'GET /api/auth/me/summary': { status: 200, body: { case_count: 3, shared_count: 1 } } }

async function fillDeleteForm(password = 'hunter2-strong', tick = true) {
  fireEvent.change(screen.getByLabelText('Your password'), { target: { value: password } })
  if (tick) fireEvent.click(screen.getByRole('checkbox'))
}

describe('AccountPage', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en')
    useToastStore.setState({ toasts: [] })
  })
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
    useAuthStore.getState().clearSession()
    useCaseStore.getState().reset()
  })

  it('sends someone who is not signed in to the sign-in page', () => {
    stubApi({})
    renderPage()
    expect(screen.getByText('login page')).toBeInTheDocument()
  })

  it('is not covered by the terms notice: whoever has not accepted can still download and delete', async () => {
    useAuthStore.getState().setSession('tok', { ...USER, terms_accepted_at: null, terms_version: null, terms_current: false })
    stubApi(SUMMARY)
    render(
      <MemoryRouter initialEntries={['/account']}>
        <TermsGate />
        <Routes>
          <Route path="/account" element={<AccountPage />} />
        </Routes>
      </MemoryRouter>,
    )
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(screen.getByRole('button', { name: 'Download my data' })).toBeEnabled()
  })

  it('shows the email, the role, the creation date and the number of saved cases', async () => {
    signIn()
    stubApi(SUMMARY)
    renderPage()
    expect(screen.getByRole('heading', { level: 1, name: 'My account' })).toBeInTheDocument()
    expect(screen.getByText('alice@example.eu')).toBeInTheDocument()
    expect(screen.getByText('Analyst')).toBeInTheDocument()
    expect(screen.getByText(/November 9, 2026|9 November 2026/)).toBeInTheDocument()
    expect(await screen.findByText('3 (shared by link: 1)')).toBeInTheDocument()
  })

  it('says so when the number of cases cannot be read', async () => {
    signIn()
    stubApi({ 'GET /api/auth/me/summary': { status: 500, body: { detail: 'boom' } } })
    renderPage()
    expect(await screen.findByText('Not available right now')).toBeInTheDocument()
  })

  describe('download', () => {
    it('fetches the file with the token and saves it under the dated name', async () => {
      signIn()
      const fetchMock = stubApi({
        ...SUMMARY,
        'GET /api/auth/me/export': { status: 200, blob: new Blob(['{"cases":[]}']) },
      })
      const names: string[] = []
      vi.stubGlobal('URL', Object.assign(URL, { createObjectURL: vi.fn(() => 'blob:x'), revokeObjectURL: vi.fn() }))
      vi.spyOn(HTMLAnchorElement.prototype, 'click').mockImplementation(function (this: HTMLAnchorElement) {
        names.push(this.download)
      })
      renderPage()
      fireEvent.click(screen.getByRole('button', { name: 'Download my data' }))
      expect(await screen.findByText('The file has been downloaded.')).toBeInTheDocument()
      const [call] = callsTo(fetchMock, 'GET', '/api/auth/me/export')
      expect((call[1] as RequestInit).headers).toMatchObject({ Authorization: 'Bearer tok' })
      expect(names).toEqual([accountExportFilename()])
      expect(names[0]).toMatch(/^symba-account-export-\d{4}-\d{2}-\d{2}\.json$/)
    })

    it('names the file after the UTC date', () => {
      expect(accountExportFilename(new Date('2026-12-03T23:59:00Z'))).toBe('symba-account-export-2026-12-03.json')
    })

    it('shows the error when the file cannot be made, and the user stays signed in', async () => {
      signIn()
      stubApi({ ...SUMMARY, 'GET /api/auth/me/export': { status: 500, body: { detail: 'disk full' } } })
      renderPage()
      fireEvent.click(screen.getByRole('button', { name: 'Download my data' }))
      expect(await screen.findByRole('alert')).toHaveTextContent('The file could not be downloaded. disk full')
      expect(useAuthStore.getState().token).toBe('tok')
    })
  })

  describe('delete', () => {
    it('explains what is deleted and links the privacy notice', () => {
      signIn()
      stubApi(SUMMARY)
      renderPage()
      const section = screen.getByRole('heading', { name: 'Delete my account' }).closest('section')!
      expect(section).toHaveTextContent('every case saved under it')
      expect(section).toHaveTextContent('the shared links to those cases, which stop working at once')
      expect(section).toHaveTextContent('Nothing can be recovered afterwards')
      expect(section).toHaveTextContent('Server backups are overwritten over time')
      expect(screen.getByRole('link', { name: 'Read the privacy notice' })).toHaveAttribute('href', '/privacy')
    })

    it('needs the password and the tick before it can be sent', () => {
      signIn()
      stubApi(SUMMARY)
      renderPage()
      const button = screen.getByRole('button', { name: 'Delete my account' })
      expect(button).toBeDisabled()
      fireEvent.change(screen.getByLabelText('Your password'), { target: { value: 'hunter2-strong' } })
      expect(button).toBeDisabled()
      fireEvent.click(screen.getByRole('checkbox'))
      expect(button).toBeEnabled()
      fireEvent.click(screen.getByRole('checkbox'))
      expect(button).toBeDisabled()
    })

    it('a wrong password shows the error and does not sign the user out', async () => {
      signIn()
      const fetchMock = stubApi({
        ...SUMMARY,
        'DELETE /api/auth/me': { status: 401, body: { detail: 'Invalid credentials' } },
      })
      renderPage()
      await fillDeleteForm('not-my-password')
      fireEvent.click(screen.getByRole('button', { name: 'Delete my account' }))
      expect(await screen.findByRole('alert')).toHaveTextContent('Wrong password. Nothing has been deleted.')
      expect(useAuthStore.getState().token).toBe('tok')
      expect(screen.queryByText('login page')).not.toBeInTheDocument()
      expect(callsTo(fetchMock, 'DELETE', '/api/auth/me')).toHaveLength(1)
    })

    it('deleting signs out, empties the browser work, and goes home with a confirmation', async () => {
      signIn()
      useCaseStore.getState().patchDraft({ q1: 'B' })
      const fetchMock = stubApi({ ...SUMMARY, 'DELETE /api/auth/me': { status: 204 } })
      renderPage()
      await fillDeleteForm()
      fireEvent.click(screen.getByRole('button', { name: 'Delete my account' }))
      expect(await screen.findByText('home page')).toBeInTheDocument()

      const [call] = callsTo(fetchMock, 'DELETE', '/api/auth/me')
      const init = call[1] as RequestInit
      expect(JSON.parse(init.body as string)).toEqual({ password: 'hunter2-strong' })
      expect(init.headers).toMatchObject({ Authorization: 'Bearer tok' })

      expect(useAuthStore.getState().token).toBeNull()
      expect(useAuthStore.getState().user).toBeNull()
      expect(useCaseStore.getState().draft.q1).toBeUndefined()
      expect(useToastStore.getState().toasts.map((t) => t.message)).toContain('Your account and its data have been deleted.')
      expect(screen.queryByText('login page')).not.toBeInTheDocument()
    })

    it('the deployment admin sees the section disabled, with the reason', () => {
      signIn('admin')
      const fetchMock = stubApi(SUMMARY)
      renderPage()
      expect(screen.getByRole('note')).toHaveTextContent('administrator account of this site')
      expect(screen.getByRole('button', { name: 'Delete my account' })).toBeDisabled()
      expect(screen.getByLabelText('Your password')).toBeDisabled()
      expect(screen.getByRole('checkbox')).toBeDisabled()
      fireEvent.submit(screen.getByLabelText('Your password').closest('form')!)
      expect(callsTo(fetchMock, 'DELETE', '/api/auth/me')).toHaveLength(0)
    })

    it('a 409 from the server says the account is the administrator', async () => {
      signIn()
      stubApi({
        ...SUMMARY,
        'DELETE /api/auth/me': { status: 409, body: { detail: 'The deployment admin account cannot be deleted from the interface' } },
      })
      renderPage()
      await fillDeleteForm()
      fireEvent.click(screen.getByRole('button', { name: 'Delete my account' }))
      expect(await screen.findByRole('alert')).toHaveTextContent('administrator account of this site')
      expect(useAuthStore.getState().token).toBe('tok')
    })

    it('an expired token ends the session instead of calling it a wrong password', async () => {
      signIn()
      stubApi({ ...SUMMARY, 'DELETE /api/auth/me': { status: 401, body: { detail: 'Token expired' } } })
      renderPage()
      await fillDeleteForm()
      fireEvent.click(screen.getByRole('button', { name: 'Delete my account' }))
      await waitFor(() => expect(useAuthStore.getState().token).toBeNull())
    })
  })
})

describe('authDeleteAccount', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    useAuthStore.getState().clearSession()
  })

  it('keeps the session on a wrong password, drops it on a token the server refuses', async () => {
    signIn()
    stubApi({ 'DELETE /api/auth/me': { status: 401, body: { detail: 'Invalid credentials' } } })
    await expect(authDeleteAccount('x')).rejects.toMatchObject({ status: 401, detail: 'Invalid credentials' })
    expect(useAuthStore.getState().token).toBe('tok')

    stubApi({ 'DELETE /api/auth/me': { status: 401, body: { detail: 'User no longer exists' } } })
    await expect(authDeleteAccount('x')).rejects.toMatchObject({ status: 401 })
    expect(useAuthStore.getState().token).toBeNull()
  })
})
