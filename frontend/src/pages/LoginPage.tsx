// Login page (Phase D).
//
// Two-tab UI: Sign in (existing user) vs Register (new user). On
// success, store the token in authStore and redirect to the route the
// user came from (default: /).

import { useState } from 'react'
import { Trans, useTranslation } from 'react-i18next'
import { Link, useLocation, useNavigate } from 'react-router-dom'

import { ApiError, authLogin, authRegister } from '../services/api'
import { useAuthStore } from '../store/authStore'

type Tab = 'login' | 'register'

export default function LoginPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation() as { state?: { from?: string; then?: string } }
  const setSession = useAuthStore((s) => s.setSession)
  const [tab, setTab] = useState<Tab>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  // "I have read the privacy notice and accept the terms of use": required to register
  const [acceptTerms, setAcceptTerms] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const redirectTo = location.state?.from || '/'

  // The server answers in English; the three expected refusals are shown in the interface language.
  function errorText(err: unknown, current: Tab): string {
    if (!(err instanceof ApiError)) return (err as Error).message
    if (current === 'register' && err.status === 403) return t('auth.errors.registrationClosed')
    // 429: too many attempts from this connection; the wait comes from the Retry-After header
    if (err.status === 429) {
      return err.retryAfterSeconds
        ? t('auth.errors.tooManyAttempts', { count: Math.max(1, Math.ceil(err.retryAfterSeconds / 60)) })
        : t('auth.errors.tooManyAttemptsNoWait')
    }
    // the server's reason for refusing a registration without the box ticked; an address
    // cannot contain spaces, so the phrase cannot come from the "already registered" answer
    if (current === 'register' && err.status === 400 && err.detail.includes('accept the terms')) {
      return t('auth.errors.termsRequired')
    }
    if (current === 'register' && err.status === 400) return t('auth.errors.emailTaken')
    if (current === 'login' && err.status === 401) return t('auth.errors.invalidCredentials')
    // 422 is FastAPI's validation error, a JSON list the reader should never see (UX round 2026-11-03)
    if (err.status === 422) {
      return err.detail.includes('"email"') ? t('auth.errors.invalidEmail') : t('auth.errors.invalidInput')
    }
    return err.detail
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (tab === 'register' && !acceptTerms) {
      setError(t('auth.errors.termsRequired'))
      return
    }
    setSubmitting(true)
    try {
      const result = tab === 'login'
        ? await authLogin({ email, password })
        : await authRegister({ email, password, accept_terms: acceptTerms })
      setSession(result.access_token, result.user)
      // `then` carries what the user was doing (e.g. saving the case) to the
      // page they come back to
      navigate(redirectTo, location.state?.then ? { state: { then: location.state.then } } : undefined)
    } catch (err) {
      setError(errorText(err, tab))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="login-page">
      <h1>{t('auth.title')}</h1>
      <p className="muted">{t('auth.subtitle')}</p>

      <div className="auth-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'login'}
          className={`auth-tab ${tab === 'login' ? 'auth-tab-active' : ''}`}
          onClick={() => { setTab('login'); setError(null) }}
        >
          {t('auth.tabLogin')}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'register'}
          className={`auth-tab ${tab === 'register' ? 'auth-tab-active' : ''}`}
          onClick={() => { setTab('register'); setError(null) }}
        >
          {t('auth.tabRegister')}
        </button>
      </div>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label className="auth-field">
          <span>{t('auth.emailLabel')}</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            autoComplete="email"
            required
            aria-required="true"
          />
        </label>
        <label className="auth-field">
          <span>{t('auth.passwordLabel')}</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
            required
            minLength={tab === 'register' ? 8 : 1}
            aria-required="true"
          />
          {tab === 'register' ? (
            <small className="muted">{t('auth.passwordHelp')}</small>
          ) : null}
        </label>

        {/* the form said nothing about the data an account keeps (UX round 6, P3-14) */}
        {tab === 'register' ? (
          <p className="auth-privacy muted">
            <Link to="/privacy" target="_blank">{t('auth.privacyLink')}</Link>
          </p>
        ) : null}

        {/* The texts open in a new tab of the app: reading them here would leave the form
            and lose what was typed. The box is required to create an account. */}
        {tab === 'register' ? (
          <label className="auth-terms">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              required
              aria-required="true"
            />
            <span>
              <Trans
                i18nKey="auth.acceptTerms"
                components={{
                  privacy: <Link to="/privacy" target="_blank" />,
                  terms: <Link to="/terms" target="_blank" />,
                }}
              />
            </span>
          </label>
        ) : null}

        {error ? <p className="error-text">{error}</p> : null}

        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting || (tab === 'register' && !acceptTerms)}
        >
          {submitting
            ? t('auth.submitting')
            : tab === 'login'
              ? t('auth.submitLogin')
              : t('auth.submitRegister')}
        </button>

        <p className="auth-skip">
          {/* back where the user came from, e.g. the result they wanted to save (UX round 4, P4-08) */}
          <Link to={redirectTo}>{t('auth.skipLink')}</Link>
        </p>
      </form>
    </div>
  )
}
