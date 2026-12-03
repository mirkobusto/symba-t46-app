// Blocking notice for a signed-in account that has not accepted the privacy notice and the
// terms of use now in force: an account created before they existed, or after the version
// was raised (`terms_current` false in /api/auth/me). It sits over every page except the two
// that hold the texts, so the user can read them and come back, and "My account", so the user
// can download their data or delete the account instead of accepting. "Accept" records it on the
// server (POST /api/auth/accept-terms); "Sign out" is the alternative.

import { useEffect, useRef, useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { authAcceptTerms } from '../services/api'
import { useAuthStore } from '../store/authStore'
import { clearLocalWork, confirmDiscard } from '../store/signOut'

/** The pages the notice does not cover: the two that carry the texts to accept, and "My
 * account". Whoever has not accepted must still be able to download their data and delete
 * their account (the rights of access and erasure do not depend on accepting the terms). */
const TEXT_PAGES = ['/privacy', '/terms', '/account']

export default function TermsGate() {
  const user = useAuthStore((s) => s.user)
  const { pathname } = useLocation()
  // strictly false: an account kept in this browser from before the field existed has no
  // value until /api/auth/me answers (SessionCheck), and is not blocked on a guess
  if (!user || user.terms_current !== false || TEXT_PAGES.includes(pathname)) return null
  return <Notice />
}

function Notice() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const setUser = useAuthStore((s) => s.setUser)
  const clearSession = useAuthStore((s) => s.clearSession)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState(false)
  const dialogRef = useRef<HTMLDivElement>(null)
  const acceptRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    acceptRef.current?.focus()
  }, [])

  async function accept() {
    setBusy(true)
    setFailed(false)
    try {
      setUser(await authAcceptTerms())
    } catch {
      setFailed(true)
    } finally {
      setBusy(false)
    }
  }

  async function signOut() {
    // the same as "Sign out" in the top bar: the case and the network go with the account
    if (!(await confirmDiscard('signOut'))) return
    clearSession()
    clearLocalWork()
    navigate('/')
  }

  // keep Tab inside the notice: the page behind it is not usable until the user answers
  function keepFocus(e: React.KeyboardEvent) {
    if (e.key !== 'Tab' || !dialogRef.current) return
    const items = [...dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')]
    if (items.length === 0) return
    const first = items[0]
    const last = items[items.length - 1]
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }

  return (
    <div className="dd-modal-backdrop">
      <div
        ref={dialogRef}
        className="dd-modal dd-dialog terms-gate"
        role="dialog"
        aria-modal="true"
        aria-labelledby="terms-gate-title"
        onKeyDown={keepFocus}
      >
        <h2 id="terms-gate-title" className="terms-gate-title">{t('auth.termsGate.title')}</h2>
        <p className="dd-modal-lead">
          <Trans
            i18nKey="auth.termsGate.body"
            components={{ privacy: <Link to="/privacy" />, terms: <Link to="/terms" /> }}
          />
        </p>
        {failed ? <p className="error-text" role="alert">{t('auth.termsGate.failed')}</p> : null}
        <div className="terms-gate-actions">
          <button
            ref={acceptRef}
            type="button"
            className="btn btn-primary"
            disabled={busy}
            onClick={() => void accept()}
          >
            {busy ? t('auth.termsGate.accepting') : t('auth.termsGate.accept')}
          </button>
          <button type="button" className="btn btn-secondary" disabled={busy} onClick={() => void signOut()}>
            {t('auth.termsGate.signOut')}
          </button>
        </div>
      </div>
    </div>
  )
}
