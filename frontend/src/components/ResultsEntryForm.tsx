// ResultsEntryForm — enter by hand the results of a study for a saved case.
//
// The tool does not compute LCA / LCC / S-LCA figures: they come from outside
// (SimaPro, openLCA, …). This form is where someone who has them types them in,
// one indicator per row, and sends them with PUT /api/scoring/{case_id}.
//
// Rule IR-04: each dimension (environmental, economic, social) is shown on its
// own. Nothing here, or in the views that read the payload, adds the dimensions
// into one total or score.

import { useId, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { ApiError, putScoring } from '../services/api'
import { useToastStore } from '../store/toastStore'
import type { Dimension, ScoringIndicator, ScoringPayload } from '../types/scoring'

interface Props {
  caseId: string
  /** The results already saved for the case, if any. */
  initial: ScoringPayload | null
  onSaved: (payload: ScoringPayload) => void
  onCancel: () => void
}

interface Row {
  /** Stable React key; not sent anywhere. */
  key: number
  /** The indicator this row was filled from. Its other fields (scale_min, scale_max, id) survive an edit. */
  original: ScoringIndicator | null
  dimension: Dimension | ''
  name: string
  value: string
  unit: string
  explanation: string
  source: string
}

type Field = 'dimension' | 'name' | 'value'
type RowErrors = Partial<Record<Field, true>>

const DIMENSIONS: Dimension[] = ['env', 'eco', 'soc']

// A number as a person types it: digits, one optional point, optional exponent.
const NUMBER_SHAPE = /^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i

function makeRow(key: number, original: ScoringIndicator | null): Row {
  return {
    key,
    original,
    dimension: original?.dimension ?? '',
    name: original?.label_en ?? '',
    value: original?.value == null ? '' : String(original.value),
    unit: original?.unit ?? '',
    explanation: original?.interpretation_en ?? '',
    source: original?.source_ref ?? '',
  }
}

function initialRows(initial: ScoringPayload | null): Row[] {
  const indicators = initial?.indicators ?? []
  return indicators.length > 0 ? indicators.map((ind, i) => makeRow(i, ind)) : [makeRow(0, null)]
}

/**
 * "0,85" -> 0.85. Returns null when the text is not a finite number.
 * parseFloat is not used: it would read "0,85" as 0 and "12abc" as 12.
 */
function parseValue(text: string): number | null {
  let s = text.trim()
  if (s === '') return null
  // a single comma and no point is a decimal comma ("1,234.5" stays invalid)
  if (s.split(',').length === 2 && !s.includes('.')) s = s.replace(',', '.')
  if (!NUMBER_SHAPE.test(s)) return null
  const n = Number(s)
  return Number.isFinite(n) ? n : null
}

function slugOf(name: string): string {
  const slug = name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
  return slug === '' ? 'indicator' : slug
}

const orNull = (s: string): string | null => (s.trim() === '' ? null : s.trim())

/** Builds the indicators of the payload from rows that already passed validation. */
function buildIndicators(rows: Row[], values: number[]): ScoringIndicator[] {
  // ids must be unique: StakeholderView keys its cards on them
  const used = new Set(rows.flatMap((r) => (r.original ? [r.original.id] : [])))
  return rows.map((row, i) => {
    let id: string
    if (row.original) {
      id = row.original.id
    } else {
      const base = `${row.dimension}.${slugOf(row.name)}`
      id = base
      for (let n = 2; used.has(id); n++) id = `${base}_${n}`
      used.add(id)
    }
    return {
      scale_min: null,
      scale_max: null,
      ...row.original,
      id,
      label_en: row.name.trim(),
      dimension: row.dimension as Dimension,
      value: values[i],
      unit: orNull(row.unit),
      interpretation_en: orNull(row.explanation),
      source_ref: orNull(row.source),
    }
  })
}

export default function ResultsEntryForm({ caseId, initial, onSaved, onCancel }: Props) {
  const { t } = useTranslation()
  const uid = useId()
  const [rows, setRows] = useState<Row[]>(() => initialRows(initial))
  const nextKey = useRef(Math.max(1, initial?.indicators.length ?? 0))
  const [errors, setErrors] = useState<Record<number, RowErrors>>({})
  const [formError, setFormError] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  function edit(key: number, patch: Partial<Row>, field?: Field) {
    setRows((rs) => rs.map((r) => (r.key === key ? { ...r, ...patch } : r)))
    if (field) {
      setErrors((errs) => {
        if (!errs[key]?.[field]) return errs
        const next = { ...errs[key] }
        delete next[field]
        return { ...errs, [key]: next }
      })
    }
  }

  function addRow() {
    setRows((rs) => [...rs, makeRow(nextKey.current++, null)])
    setFormError(null)
  }

  function removeRow(key: number) {
    setRows((rs) => rs.filter((r) => r.key !== key))
    setErrors((errs) => {
      const next = { ...errs }
      delete next[key]
      return next
    })
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    if (saving) return
    setFormError(null)

    if (rows.length === 0) {
      setFormError(t('stakeholder.resultsEntry.errors.noRows'))
      return
    }
    const found: Record<number, RowErrors> = {}
    const values: number[] = []
    for (const row of rows) {
      const rowErrors: RowErrors = {}
      if (row.name.trim() === '') rowErrors.name = true
      if (!DIMENSIONS.includes(row.dimension as Dimension)) rowErrors.dimension = true
      const n = parseValue(row.value)
      if (n === null) rowErrors.value = true
      else values.push(n)
      if (Object.keys(rowErrors).length > 0) found[row.key] = rowErrors
    }
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const payload: ScoringPayload = {
      case_id: caseId,
      source: 'manual entry',
      schema_version: '1.0-draft',
      computed_at: new Date().toISOString(),
      indicators: buildIndicators(rows, values),
      notes: initial?.notes ?? null,
    }

    setSaving(true)
    try {
      const saved = await putScoring(caseId, payload)
      useToastStore.getState().push({ type: 'success', message: t('stakeholder.resultsEntry.saved') })
      onSaved(saved)
    } catch (err) {
      if (err instanceof ApiError && err.status === 403) setFormError(t('stakeholder.resultsEntry.errors.forbidden'))
      else if (err instanceof ApiError && err.status === 404) setFormError(t('stakeholder.resultsEntry.errors.notSaved'))
      else setFormError(t('stakeholder.resultsEntry.errors.failed'))
    } finally {
      setSaving(false)
    }
  }

  function fieldError(row: Row, field: Field): { invalid: boolean; id: string } {
    return { invalid: errors[row.key]?.[field] === true, id: `${uid}-${row.key}-${field}-error` }
  }

  return (
    <form className="results-entry dd-card" onSubmit={handleSave} noValidate aria-labelledby={`${uid}-title`}>
      <h2 id={`${uid}-title`} className="results-entry-title">{t('stakeholder.resultsEntry.title')}</h2>
      <p className="dd-muted results-entry-intro">{t('stakeholder.resultsEntry.intro')}</p>
      <p className="dd-muted results-entry-hint">{t('stakeholder.resultsEntry.requiredHint')}</p>

      <div className="results-entry-rows">
        {rows.map((row, i) => {
          const dimErr = fieldError(row, 'dimension')
          const nameErr = fieldError(row, 'name')
          const valueErr = fieldError(row, 'value')
          return (
            <div
              key={row.key}
              role="group"
              aria-label={t('stakeholder.resultsEntry.rowLabel', { n: i + 1 })}
              className="results-entry-row"
            >
              <div className="results-entry-cell results-entry-dimension">
                <label className="results-entry-field results-entry-required">
                  <span>{t('stakeholder.resultsEntry.dimension')}</span>
                  <select
                    value={row.dimension}
                    onChange={(e) => edit(row.key, { dimension: e.target.value as Dimension | '' }, 'dimension')}
                    aria-required="true"
                    aria-invalid={dimErr.invalid || undefined}
                    aria-describedby={dimErr.invalid ? dimErr.id : undefined}
                  >
                    <option value="">{t('stakeholder.resultsEntry.choose')}</option>
                    {DIMENSIONS.map((d) => (
                      <option key={d} value={d}>{t(`stakeholder.resultsEntry.dimensions.${d}`)}</option>
                    ))}
                  </select>
                </label>
                {dimErr.invalid ? (
                  <small id={dimErr.id} className="results-entry-error">{t('stakeholder.resultsEntry.errors.dimension')}</small>
                ) : null}
              </div>

              <div className="results-entry-cell results-entry-name">
                <label className="results-entry-field results-entry-required">
                  <span>{t('stakeholder.resultsEntry.name')}</span>
                  <input
                    type="text"
                    value={row.name}
                    placeholder={t('stakeholder.resultsEntry.namePlaceholder')}
                    onChange={(e) => edit(row.key, { name: e.target.value }, 'name')}
                    aria-required="true"
                    aria-invalid={nameErr.invalid || undefined}
                    aria-describedby={nameErr.invalid ? nameErr.id : undefined}
                  />
                </label>
                {nameErr.invalid ? (
                  <small id={nameErr.id} className="results-entry-error">{t('stakeholder.resultsEntry.errors.name')}</small>
                ) : null}
              </div>

              <div className="results-entry-cell results-entry-value">
                <label className="results-entry-field results-entry-required">
                  <span>{t('stakeholder.resultsEntry.value')}</span>
                  {/* text, not number: a number input empties "0,85" and "12abc" before we can say what is wrong */}
                  <input
                    type="text"
                    inputMode="decimal"
                    value={row.value}
                    onChange={(e) => edit(row.key, { value: e.target.value }, 'value')}
                    aria-required="true"
                    aria-invalid={valueErr.invalid || undefined}
                    aria-describedby={valueErr.invalid ? valueErr.id : undefined}
                  />
                </label>
                {valueErr.invalid ? (
                  <small id={valueErr.id} className="results-entry-error">{t('stakeholder.resultsEntry.errors.value')}</small>
                ) : null}
              </div>

              <div className="results-entry-cell results-entry-unit">
                <label className="results-entry-field">
                  <span>{t('stakeholder.resultsEntry.unit')}</span>
                  <input
                    type="text"
                    value={row.unit}
                    placeholder={t('stakeholder.resultsEntry.unitPlaceholder')}
                    onChange={(e) => edit(row.key, { unit: e.target.value })}
                  />
                </label>
              </div>

              <div className="results-entry-cell results-entry-explanation">
                <label className="results-entry-field">
                  <span>{t('stakeholder.resultsEntry.explanation')}</span>
                  <input
                    type="text"
                    value={row.explanation}
                    onChange={(e) => edit(row.key, { explanation: e.target.value })}
                  />
                </label>
              </div>

              <div className="results-entry-cell results-entry-source">
                <label className="results-entry-field">
                  <span>{t('stakeholder.resultsEntry.source')}</span>
                  <input
                    type="text"
                    value={row.source}
                    placeholder={t('stakeholder.resultsEntry.sourcePlaceholder')}
                    onChange={(e) => edit(row.key, { source: e.target.value })}
                  />
                </label>
              </div>

              <div className="results-entry-cell results-entry-remove">
                <button type="button" className="dd-btn dd-btn-ghost" onClick={() => removeRow(row.key)}>
                  {t('stakeholder.resultsEntry.remove')}
                </button>
              </div>
            </div>
          )
        })}
      </div>

      <div className="results-entry-add">
        <button type="button" className="dd-btn dd-btn-secondary" onClick={addRow}>
          {t('stakeholder.resultsEntry.addIndicator')}
        </button>
      </div>

      {formError ? <p className="error-text" role="alert">{formError}</p> : null}

      <div className="dd-page-actions results-entry-actions">
        <button type="submit" className="dd-btn dd-btn-primary" disabled={saving} aria-busy={saving || undefined}>
          {t('stakeholder.resultsEntry.save')}
        </button>
        <button type="button" className="dd-btn dd-btn-secondary" onClick={onCancel} disabled={saving}>
          {t('stakeholder.resultsEntry.cancel')}
        </button>
      </div>
    </form>
  )
}
