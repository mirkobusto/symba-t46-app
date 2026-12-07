import '@testing-library/jest-dom'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'

import i18n from '../i18n'
import de from '../i18n/locales/de'
import en from '../i18n/locales/en'
import es from '../i18n/locales/es'
import fr from '../i18n/locales/fr'
import itLocale from '../i18n/locales/it'
import PrivacyPage from '../pages/PrivacyPage'

beforeEach(async () => {
  await i18n.changeLanguage('en')
})

describe('PrivacyPage (draft notice)', () => {
  function renderPage() {
    return render(
      <MemoryRouter>
        <PrivacyPage />
      </MemoryRouter>,
    )
  }

  it('says it is a draft and lists the eight sections, with the data anchor the footer links to', () => {
    renderPage()
    expect(screen.getByRole('note')).toHaveTextContent(/DRAFT for legal review/)
    expect(screen.getAllByRole('heading', { level: 2 })).toHaveLength(8)
    expect(document.getElementById('security')).toBeInTheDocument()
    // the footer's "Browser storage" link targets the section that lists the browser keys
    expect(document.getElementById('data')).toBeInTheDocument()
  })

  it('describes what the code really stores', () => {
    renderPage()
    const text = document.body.textContent ?? ''
    for (const fact of ['bcrypt', 'symba-auth', 'symba-case-draft', 'IP address', 'no cookies']) {
      expect(text).toContain(fact)
    }
  })

  it('leaves what only the controller knows as placeholders instead of inventing it', () => {
    renderPage()
    expect((document.body.textContent ?? '').match(/\[PLACEHOLDER/g)?.length).toBeGreaterThanOrEqual(6)
  })

  it('states the facts of the deployment: administrator, hosting, backups, logs, token, security', () => {
    renderPage()
    const text = document.body.textContent ?? ''
    for (const fact of [
      'fixed in the configuration of the tool',
      'Contabo GmbH',
      'last 14 nightly copies',
      '5 files of 10 MB',
      'no log directive',
      'valid 12 hours',
      'HSTS',
      'symba-stale-chunk-reload',
      'Download my data',
      'Delete my account',
      'article 6(1)(b)',
      'article 6(1)(f)',
      'draft 3, 2026-12-03',
    ]) {
      expect(text).toContain(fact)
    }
    // the old wording, wrong since the administrator is pinned by SYMBA_ADMIN_EMAIL
    expect(text).not.toContain('the first account registered')
    expect(text).not.toContain('not self-service yet')
  })

  it('says who can see the counts of the cases dashboard, and that the country pages use shared cases only', () => {
    renderPage()
    const text = document.body.textContent ?? ''
    expect(text).toContain('The cases dashboard is open to anyone')
    expect(text).toContain('counts over all saved cases, shared or not')
    expect(text).toContain('never shows the content of a case or who saved it')
    expect(text).toContain('The country pages count and list only shared cases')
  })

  it('says the sign-in limiter keeps the IP address of attempts in memory only, and for how long', () => {
    renderPage()
    const text = document.body.textContent ?? ''
    expect(text).toContain('keeps in memory the IP address and the time of those attempts')
    expect(text).toContain('five minutes (sign-in) or one hour (registration)')
    expect(text).toContain('not written to disk')
  })

  it('has the dashboard sentence in every language, in section 5 (who can see it)', () => {
    for (const loc of [en, itLocale, fr, de, es]) {
      const recipients = loc.privacy.sections.find((sec: { id: string }) => sec.id === 'recipients')
      expect(recipients?.paragraphs).toHaveLength(4)
    }
    expect(itLocale.privacy.sections.find((sec: { id: string }) => sec.id === 'recipients')?.paragraphs.join(' ')).toContain(
      'Le pagine per paese contano ed elencano solo i casi condivisi',
    )
  })

  it('links the Terms of use and My account instead of printing the markup', () => {
    renderPage()
    expect(screen.getByRole('link', { name: 'Terms of use' })).toHaveAttribute('href', '/terms')
    for (const link of screen.getAllByRole('link', { name: 'My account' })) {
      expect(link).toHaveAttribute('href', '/account')
    }
    expect(document.body.textContent).not.toMatch(/\]\(\//)
  })

  it.each(['en', 'it', 'fr', 'de', 'es'])('turns every page link of the %s text into a link', async (lang) => {
    await i18n.changeLanguage(lang)
    renderPage()
    expect(document.body.textContent).not.toMatch(/\]\(\//)
    expect(Array.from(document.querySelectorAll('.privacy a')).map((a) => a.getAttribute('href')))
      .toEqual(['/terms', '/account', '/account'])
  })

  it('has an Italian version without placeholders in English', async () => {
    await i18n.changeLanguage('it')
    renderPage()
    expect(screen.getByRole('note')).toHaveTextContent(/BOZZA per revisione legale/)
    expect(document.body.textContent).toContain('[SEGNAPOSTO')
    expect(document.body.textContent).toContain('bozza 3, 2026-12-03')
    expect(document.body.textContent).not.toContain('[PLACEHOLDER')
  })

  it('names the controller, the contact and the supervisory authority instead of placeholders', () => {
    renderPage()
    const text = document.body.textContent ?? ''
    for (const fact of [
      'ENCO S.r.l., Via Michelangelo Schipa 115, 80122 Napoli (Italy)',
      '05195140636',
      'info@enco-consulting.it',
      'enco-consulting@pec.it',
      'No Data Protection Officer has been appointed [PLACEHOLDER: confirm]',
      'Garante per la protezione dei dati personali (Italy), www.garanteprivacy.it',
    ]) {
      expect(text).toContain(fact)
    }
    // the legal basis is proposed and marked for the controller to confirm
    expect(text.match(/\[to be confirmed by the controller\]/g)).toHaveLength(2)
    expect(text).not.toContain('[PLACEHOLDER: the SYMBA partner')
    expect(text).not.toContain('[PLACEHOLDER: contact]')
    expect(text).not.toContain('[PLACEHOLDER: authority]')
  })

  it('names the controller in Italian too', async () => {
    await i18n.changeLanguage('it')
    renderPage()
    const text = document.body.textContent ?? ''
    for (const fact of ['ENCO S.r.l., Via Michelangelo Schipa 115, 80122 Napoli (Italia)', '05195140636',
      'info@enco-consulting.it', 'Garante per la protezione dei dati personali (Italia)', 'articolo 6(1)(b)', 'articolo 6(1)(f)']) {
      expect(text).toContain(fact)
    }
    expect(text.match(/\[da confermare da parte del titolare\]/g)).toHaveLength(2)
  })

  // the notice quotes the names of the pages and buttons: they must be the ones on screen
  it.each([['en', en], ['it', itLocale], ['fr', fr], ['de', de], ['es', es]])(
    'quotes the real labels of the interface in %s', async (lang, locale) => {
      await i18n.changeLanguage(lang)
      renderPage()
      const text = document.body.textContent ?? ''
      const ui = (locale as typeof en).account
      expect(text).toContain(ui.menuLink)
      expect(text).toContain(`"${ui.download.button}"`)
      expect(text).toContain(`"${ui.delete.button}"`)
      expect(screen.getByRole('link', { name: (locale as typeof en).footer.terms })).toHaveAttribute('href', '/terms')
    })
})
