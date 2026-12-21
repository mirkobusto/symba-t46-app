// StakeholderReportPage — Phase B of the T4.6 roadmap.
//
// Wraps StakeholderView with the 4 stakeholder type tabs. The current
// case is read from caseStore.result (or .draft as fallback); the
// scoring payload, if any, is fetched from /api/scoring/{caseId}.
// A 404 from the scoring endpoint means CIRCE has not yet ingested
// the numbers, and the page renders the placeholder banner.
//
// In v1 the case_id used for scoring lookup is read from
// caseStore.result.id (set after running the pipeline). For unsaved
// drafts there is no server-side case_id, so scoring is automatically
// "not yet available".
//
// For a saved case the owner can type the results in by hand (the figures
// are calculated outside the tool): "Add results" / "Edit results" opens
// ResultsEntryForm above the views. The server stays the authority on who
// may write (403 is handled in the form).

import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

import ResultsEntryForm from '../components/ResultsEntryForm'
import StakeholderView, {
  type StakeholderType,
} from '../components/StakeholderView'
import { useHealth } from '../hooks/useHealth'
import { ApiError, fetchScoring } from '../services/api'
import { useAuthStore } from '../store/authStore'
import { useCaseStore } from '../store/caseStore'
import { verdictFor } from './resultNarrative'
import type { ScoringPayload } from '../types/scoring'

const STAKEHOLDERS: StakeholderType[] = [
  'industry',
  'community',
  'authority',
  'end-user',
]

export default function StakeholderReportPage() {
  const { t } = useTranslation()
  const result = useCaseStore((s) => s.result)
  const draft = useCaseStore((s) => s.draft)
  const sourceCase = result ?? draft
  // without a configured case there is no result to go back to and no file to
  // open: a reader who came for a report they received was offered both
  // (UX round 6, P4-16)
  const hasCase = verdictFor(sourceCase, (key, fallback) => t(key, { defaultValue: fallback ?? '' })) !== null

  const [active, setActive] = useState<StakeholderType>('industry')
  const [scoring, setScoring] = useState<ScoringPayload | null>(null)
  const [loadingScoring, setLoadingScoring] = useState(true)
  // the saved results could not be fetched (not a plain "none yet"): what is saved is unknown
  const [scoringFailed, setScoringFailed] = useState(false)
  const [entryOpen, setEntryOpen] = useState(false)

  // The scoring payload is keyed by the *server* case id (CaseRecord),
  // which is what CIRCE ingests against. sourceCase.id is the engine's
  // own UUID for the in-memory case: fetching by it means the report
  // would still say "not yet available" after a successful ingest.
  const caseId = useCaseStore((s) => s.serverCaseId)
  const signedIn = useAuthStore((s) => s.token !== null)
  const { anonymousSave } = useHealth()
  // Results can be typed in only for a saved case, by someone who can save to the
  // server. Not before the saved results have been fetched, and not if fetching them
  // failed: the button would say "Add" and a save would replace what is already there.
  const canEnterResults =
    caseId !== null && !loadingScoring && !scoringFailed && (signedIn || anonymousSave === true)

  useEffect(() => {
    // Avoid synchronous setState at effect start (eslint
    // react-hooks/set-state-in-effect). For !caseId we defer the
    // null/false transition to a microtask.
    let cancelled = false
    if (!caseId) {
      Promise.resolve().then(() => {
        if (!cancelled) {
          setScoring(null)
          setScoringFailed(false)
          setLoadingScoring(false)
        }
      })
      return () => {
        cancelled = true
      }
    }
    fetchScoring(caseId)
      .then((s) => {
        if (!cancelled) {
          setScoring(s)
          setScoringFailed(false)
          setLoadingScoring(false)
        }
      })
      .catch((e: unknown) => {
        if (cancelled) return
        if (e instanceof ApiError && e.status === 404) {
          setScoring(null)
          setScoringFailed(false)
        } else {
          setScoring(null)
          setScoringFailed(true)
          console.warn('fetchScoring failed', e)
        }
        setLoadingScoring(false)
      })
    return () => {
      cancelled = true
    }
  }, [caseId])

  return (
    <div className="dd-page stakeholder-page">
      <div className="dd-page-head">
        <div>
          <h1 className="dd-page-title">{t('stakeholder.title')}</h1>
          <p className="dd-page-sub">{t('stakeholder.subtitle')}</p>
        </div>
        {canEnterResults && !entryOpen ? (
          <button type="button" className="dd-btn dd-btn-primary" onClick={() => setEntryOpen(true)}>
            {scoring && scoring.indicators.length > 0
              ? t('stakeholder.resultsEntry.editButton')
              : t('stakeholder.resultsEntry.addButton')}
          </button>
        ) : null}
      </div>

      {/* once open, the form stays until saved or cancelled, even if the health poll blinks */}
      {entryOpen && caseId ? (
        <ResultsEntryForm
          key={caseId}
          caseId={caseId}
          initial={scoring}
          onSaved={(saved) => {
            setScoring(saved)
            setEntryOpen(false)
          }}
          onCancel={() => setEntryOpen(false)}
        />
      ) : null}

      <div className="dd-tabs" role="tablist">
        {STAKEHOLDERS.map((s) => (
          <button
            key={s}
            type="button"
            role="tab"
            aria-selected={active === s}
            className={`dd-tab ${active === s ? 'dd-tab-active' : ''}`}
            onClick={() => setActive(s)}
          >
            {t(`stakeholder.tabs.${s}`)}
          </button>
        ))}
      </div>

      {loadingScoring ? (
        <p className="dd-muted">{t('stakeholder.loadingScoring')}</p>
      ) : (
        <StakeholderView
          stakeholderType={active}
          caseData={sourceCase}
          scoring={scoring}
        />
      )}

      {hasCase ? (
        <div className="dd-page-actions">
          {result ? (
            <Link to="/result" className="dd-btn dd-btn-secondary">
              {t('stakeholder.backToResult')}
            </Link>
          ) : null}
          <Link to="/data-collection" className="dd-btn dd-btn-secondary">
            {t('stakeholder.openDcf')}
          </Link>
        </div>
      ) : (
        <div className="dd-page-actions">
          <p className="dd-muted" style={{ flexBasis: '100%', margin: 0 }}>{t('stakeholder.noCaseReader')}</p>
          <Link to="/#presets" className="dd-btn dd-btn-primary">
            {t('stakeholder.seeExample')}
          </Link>
        </div>
      )}
    </div>
  )
}
