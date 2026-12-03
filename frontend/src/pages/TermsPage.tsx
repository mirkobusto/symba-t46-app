// Terms of use of THIS tool (the project website has its own pages).
//
// A DRAFT, built like PrivacyPage: the facts come from what the tool does (accounts, saved
// cases, sharing); everything only the controller of the deployment knows is a [PLACEHOLDER].
// It needs a legal review before it is the text of record. The version line carries the date
// of TERMS_VERSION (backend/app/auth/terms.py): raising it asks every account to accept again.
// A text may link another page as [My account](/account) (see pageLinks).

import { useTranslation } from 'react-i18next'

import { withLinks } from './pageLinks'

interface Section {
  id: string
  title: string
  paragraphs: string[]
  items: string[]
}

export default function TermsPage() {
  const { t } = useTranslation()
  const sections = t('terms.sections', { returnObjects: true }) as unknown as Section[]
  return (
    <div className="about privacy terms">
      <h1>{t('terms.title')}</h1>
      {/* fr/de/es carry the English draft until the legal review: say so in the
          reader's language, as the privacy notice does; empty in en and it */}
      {t('terms.languageNote') ? (
        <p className="privacy-draft" role="note">{t('terms.languageNote')}</p>
      ) : null}
      <p className="privacy-draft" role="note">
        {t('terms.draft')}
      </p>
      {sections.map((s) => (
        <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
          <h2 id={`${s.id}-title`}>{s.title}</h2>
          {s.paragraphs.map((p) => (
            <p key={p}>{withLinks(p)}</p>
          ))}
          {s.items.length > 0 ? (
            <ul>
              {s.items.map((item) => (
                <li key={item}>{withLinks(item)}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}
      <p className="muted">{t('terms.updated')}</p>
    </div>
  )
}
