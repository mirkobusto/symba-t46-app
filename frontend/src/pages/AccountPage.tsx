// My account: what the account holds, a file of all of it, and erasure.
//
// The rights of access, portability and erasure (GDPR arts. 15, 17, 20) as a
// page for a signed-in user: the account details and the number of saved
// cases, "Download my data" (one JSON file, GET /api/auth/me/export) and
// "Delete my account" (DELETE /api/auth/me, after the password and an explicit
// tick). Deleting signs out exactly like "Sign out": the case and the network
// kept in this browser are emptied too. The deployment admin cannot delete the
// account from here: the section is shown, disabled, with the reason.

import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, Navigate, useNavigate } from 'react-router-dom'

import {
  ApiError,
  WRONG_PASSWORD_DETAIL,
  authDeleteAccount,
  authExport,
  authSummary,
} from '../services/api'
import { useAuthStore } from '../store/authStore'
import { clearLocalWork } from '../store/signOut'
import { useToastStore } from '../store/toastStore'
import type { AccountSummary } from '../types/auth'
import { accountExportFilename } from './accountFilename'

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

/** The server stores UTC times and sends them without a zone: read them as UTC. */
function utcDate(iso: string): Date {
  return new Date(/(Z|[+-]\d\d:?\d\d)$/.test(iso) ? iso : `${iso}Z`)
}

export default function AccountPage() {
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const token = useAuthStore((s) => s.token)
  const clearSession = useAuthStore((s) => s.clearSession)

  const [summary, setSummary] = useState<AccountSummary | null>(null)
  const [summaryFailed, setSummaryFailed] = useState(false)

  const [downloading, setDownloading] = useState(false)
  const [downloaded, setDownloaded] = useState(false)
  const [downloadError, setDownloadError] = useState<string | null>(null)

  const [password, setPassword] = useState('')
  const [confirmed, setConfirmed] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [deleteError, setDeleteError] = useState<string | null>(null)
  // set once the account is gone: signing out must not send the page to /login
  const [gone, setGone] = useState(false)

  // the count of the cases this account owns, for the page
  useEffect(() => {
    if (!token) return
    let cancelled = false
    authSummary()
      .then((s) => { if (!cancelled) setSummary(s) })
      .catch(() => { if (!cancelled) setSummaryFailed(true) })
    return () => { cancelled = true }
  }, [token])

  if (!user || !token) {
    if (gone) return null
    // back to this page after signing in (the pattern of the sign-in link)
    return <Navigate to="/login" state={{ from: '/account' }} replace />
  }

  // the deployment admin keeps the account: the page says why instead of hiding the section
  const isAdmin = user.role === 'admin'
  const created = utcDate(user.created_at)
  const createdText = Number.isNaN(created.getTime())
    ? user.created_at
    : created.toLocaleDateString(i18n.language, { year: 'numeric', month: 'long', day: 'numeric' })
  const casesText = summary
    ? t('account.facts.casesValue', { count: summary.case_count, shared: summary.shared_count })
    : summaryFailed ? t('account.facts.casesUnknown') : t('account.facts.casesLoading')

  async function handleDownload() {
    setDownloading(true)
    setDownloaded(false)
    setDownloadError(null)
    try {
      triggerDownload(await authExport(), accountExportFilename())
      setDownloaded(true)
    } catch (e) {
      setDownloadError(e instanceof ApiError && e.status === 401
        ? t('auth.sessionExpired')
        : t('account.download.error', { detail: e instanceof Error ? e.message : '' }))
    } finally {
      setDownloading(false)
    }
  }

  function deleteErrorText(e: unknown): string {
    if (e instanceof ApiError) {
      if (e.status === 401) {
        return e.detail === WRONG_PASSWORD_DETAIL ? t('account.delete.errors.wrongPassword') : t('auth.sessionExpired')
      }
      if (e.status === 409) return t('account.delete.errors.admin')
      return t('account.delete.errors.other', { detail: e.detail })
    }
    return t('account.delete.errors.other', { detail: (e as Error).message })
  }

  async function handleDelete(e: React.FormEvent) {
    e.preventDefault()
    if (isAdmin || !confirmed || !password || deleting) return
    setDeleteError(null)
    setDeleting(true)
    try {
      await authDeleteAccount(password)
    } catch (err) {
      setDeleteError(deleteErrorText(err))
      setDeleting(false)
      return
    }
    // signed out as "Sign out" does (the case and the network in this browser
    // go too), then home with the confirmation: the toast outlives the page
    setGone(true)
    useToastStore.getState().push({ type: 'success', message: t('account.delete.done'), durationMs: 12000 })
    clearSession()
    clearLocalWork()
    navigate('/')
  }

  return (
    <div className="about account">
      <h1>{t('account.title')}</h1>
      <p className="muted">{t('account.intro')}</p>

      <section className="dd-card account-card" aria-labelledby="account-details-title">
        <h2 id="account-details-title">{t('account.facts.title')}</h2>
        <dl className="account-facts">
          <div>
            <dt>{t('account.facts.email')}</dt>
            <dd>{user.email}</dd>
          </div>
          <div>
            <dt>{t('account.facts.role')}</dt>
            <dd>{t(`account.roles.${user.role}`, { defaultValue: user.role })}</dd>
          </div>
          <div>
            <dt>{t('account.facts.created')}</dt>
            <dd>{createdText}</dd>
          </div>
          <div>
            <dt>{t('account.facts.cases')}</dt>
            <dd>{casesText}</dd>
          </div>
        </dl>
        <p className="muted account-note">
          {t('account.facts.casesNote')} <Link to="/cases">{t('account.facts.casesLink')}</Link>
        </p>
      </section>

      <section className="dd-card account-card" aria-labelledby="account-download-title">
        <h2 id="account-download-title">{t('account.download.title')}</h2>
        <p>{t('account.download.body')}</p>
        <div className="account-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => void handleDownload()}
            disabled={downloading}
          >
            {downloading ? t('account.download.working') : t('account.download.button')}
          </button>
        </div>
        {downloaded ? <p className="account-status" role="status">{t('account.download.done')}</p> : null}
        {downloadError ? <p className="error-text" role="alert">{downloadError}</p> : null}
      </section>

      <section className="dd-card account-card account-danger" aria-labelledby="account-delete-title">
        <h2 id="account-delete-title">{t('account.delete.title')}</h2>
        <p>{t('account.delete.lead')}</p>
        <ul>
          <li>{t('account.delete.items.account')}</li>
          <li>{t('account.delete.items.cases')}</li>
          <li>{t('account.delete.items.content')}</li>
          <li>{t('account.delete.items.shared')}</li>
          <li>{t('account.delete.items.browser')}</li>
        </ul>
        <p><strong>{t('account.delete.irreversible')}</strong></p>
        <p className="muted">
          {t('account.delete.backups')} <Link to="/privacy">{t('account.delete.privacyLink')}</Link>
        </p>

        {isAdmin ? (
          <p className="account-admin-note" id="account-admin-reason" role="note">{t('account.delete.adminReason')}</p>
        ) : null}

        <form className="auth-form account-delete-form" onSubmit={(e) => void handleDelete(e)}>
          <fieldset disabled={isAdmin || deleting} aria-describedby={isAdmin ? 'account-admin-reason' : undefined}>
            <label className="auth-field">
              <span>{t('account.delete.passwordLabel')}</span>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
                aria-required="true"
              />
            </label>
            <label className="account-confirm">
              <input
                type="checkbox"
                checked={confirmed}
                onChange={(e) => setConfirmed(e.target.checked)}
              />
              <span>{t('account.delete.confirmLabel')}</span>
            </label>
            {deleteError ? <p className="error-text" role="alert">{deleteError}</p> : null}
            <div className="account-actions">
              <button
                type="submit"
                className="btn btn-danger"
                disabled={isAdmin || deleting || !confirmed || password === ''}
              >
                {deleting ? t('account.delete.working') : t('account.delete.button')}
              </button>
            </div>
          </fieldset>
        </form>
      </section>
    </div>
  )
}
