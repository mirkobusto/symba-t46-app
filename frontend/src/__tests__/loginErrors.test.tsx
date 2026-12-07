import '@testing-library/jest-dom'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import i18n from '../i18n'
import LoginPage from '../pages/LoginPage'

// The server refuses in English ("Registration is closed", ...). The three refusals a visitor can
// meet on a public instance are shown in the interface language, not as raw server text.
function refuseWith(status: number, detail: string, headers: Record<string, string> = {}) {
  vi.stubGlobal(
    'fetch',
    vi.fn(() =>
      Promise.resolve({
        ok: false,
        status,
        statusText: 'x',
        headers: new Headers(headers),
        json: () => Promise.resolve({ detail }),
        text: () => Promise.resolve(JSON.stringify({ detail })),
      } as Response),
    ),
  )
}

async function submit(tab: 'Sign in' | 'Create account') {
  render(
    <MemoryRouter>
      <LoginPage />
    </MemoryRouter>,
  )
  fireEvent.click(screen.getByRole('tab', { name: tab }))
  fireEvent.change(screen.getByLabelText(/Email/), { target: { value: 'someone@example.eu' } })
  fireEvent.change(screen.getByLabelText(/Password/), { target: { value: 'hunter2-strong' } })
  // the box that accepts the privacy notice and the terms of use is required to register
  const box = screen.queryByRole('checkbox')
  if (box) fireEvent.click(box)
  fireEvent.click(screen.getAllByRole('button', { name: tab }).find((b) => b.getAttribute('type') === 'submit')!)
}

describe('LoginPage refusals', () => {
  beforeEach(async () => {
    await i18n.changeLanguage('en')
  })
  afterEach(() => vi.unstubAllGlobals())

  it('explains a closed registration', async () => {
    refuseWith(403, 'Registration is closed')
    await submit('Create account')
    expect(await screen.findByText(/Registration is closed on this instance/)).toBeInTheDocument()
  })

  it('explains an address that is already registered', async () => {
    refuseWith(400, "Email 'someone@example.eu' already registered")
    await submit('Create account')
    expect(await screen.findByText(/already exists. Try signing in/)).toBeInTheDocument()
  })

  it('says wrong email or password on a refused sign-in', async () => {
    refuseWith(401, 'Invalid credentials')
    await submit('Sign in')
    expect(await screen.findByText('Wrong email or password.')).toBeInTheDocument()
  })

  it('drops the message when the visitor switches tab', async () => {
    refuseWith(401, 'Invalid credentials')
    await submit('Sign in')
    expect(await screen.findByText('Wrong email or password.')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('tab', { name: 'Create account' }))
    expect(screen.queryByText('Wrong email or password.')).toBeNull()
  })

  it('translates with the interface language', async () => {
    await i18n.changeLanguage('it')
    refuseWith(403, 'Registration is closed')
    await submit('Crea account' as 'Create account')
    await waitFor(() =>
      expect(screen.getByText(/La registrazione è chiusa su questa istanza/)).toBeInTheDocument(),
    )
  })

  it('says to wait, in minutes, when the server answers 429 on sign-in', async () => {
    refuseWith(429, 'Too many sign-in attempts. Try again in 4 minutes.', { 'Retry-After': '230' })
    await submit('Sign in')
    // 230 s rounds up to 4 minutes; the server's English text is not shown
    expect(await screen.findByText('Too many attempts from this connection. Wait 4 minutes and try again.')).toBeInTheDocument()
    expect(screen.queryByText(/Too many sign-in attempts/)).toBeNull()
  })

  it('uses the singular for one minute, and never says 0 minutes', async () => {
    refuseWith(429, 'Too many sign-in attempts. Try again in 20 seconds.', { 'Retry-After': '20' })
    await submit('Sign in')
    expect(await screen.findByText('Too many attempts from this connection. Wait 1 minute and try again.')).toBeInTheDocument()
  })

  it('says to wait on a refused registration too (the wait can be an hour)', async () => {
    refuseWith(429, 'Too many registration attempts. Try again in 1 hour.', { 'Retry-After': '3600' })
    await submit('Create account')
    expect(await screen.findByText('Too many attempts from this connection. Wait 60 minutes and try again.')).toBeInTheDocument()
  })

  it('still says something useful when the Retry-After header is missing or not a number', async () => {
    refuseWith(429, 'Too many sign-in attempts.', { 'Retry-After': 'soon' })
    await submit('Sign in')
    expect(await screen.findByText('Too many attempts from this connection. Wait a few minutes and try again.')).toBeInTheDocument()
  })

  it.each([
    ['it', 'Troppi tentativi da questa connessione. Aspetta 2 minuti e riprova.'],
    ['fr', 'Trop de tentatives depuis cette connexion. Attendez 2 minutes et réessayez.'],
    ['de', 'Zu viele Versuche von dieser Verbindung aus. Warten Sie 2 Minuten und versuchen Sie es erneut.'],
    ['es', 'Demasiados intentos desde esta conexión. Espera 2 minutos y vuelve a intentarlo.'],
  ])('shows the 429 in the interface language (%s)', async (lang, text) => {
    await i18n.changeLanguage(lang)
    refuseWith(429, 'Too many sign-in attempts. Try again in 2 minutes.', { 'Retry-After': '120' })
    render(
      <MemoryRouter>
        <LoginPage />
      </MemoryRouter>,
    )
    fireEvent.change(document.querySelector('input[type="email"]')!, { target: { value: 'someone@example.eu' } })
    fireEvent.change(document.querySelector('input[type="password"]')!, { target: { value: 'hunter2-strong' } })
    fireEvent.submit(document.querySelector('form')!)
    await waitFor(() => expect(screen.getByText(text)).toBeInTheDocument())
  })

})
