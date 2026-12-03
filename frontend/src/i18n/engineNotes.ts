// Engine notes (Case.warnings) in the reader's language.
//
// The engine writes each note in English (`message`) with a stable `code` and,
// where the text depends on the case, `params`: the flow, the D4.1 sector
// chapter (§20…§24) and the variant of the text. The translations live in the
// locales under result.engineNotes; the English message stays the fallback, so
// a note the client does not know yet is never lost. A backend test
// (test_engine_notes_i18n.py) keeps the codes and variants in step with en.ts.

import type { TFunction } from 'i18next'

import type { CaseWarning } from '../types/api'

// Results saved before the D4.1 was submitted as one document carry the sector
// chapter under its Part 2 number (§4…§8); the submitted D4.1 numbers it §20…§24.
const LEGACY_CHAPTER: Record<string, string> = { '§4': '§20', '§5': '§21', '§6': '§22', '§7': '§23', '§8': '§24' }

export function chapterName(t: TFunction, chapter?: string): string | undefined {
  if (!chapter) return undefined
  const first = chapter.split(' ')[0]
  const number = LEGACY_CHAPTER[first] ?? first
  return t(`result.sectorChapters.${number}`, { defaultValue: chapter })
}

export function translateNote(
  t: TFunction, w: CaseWarning, plain = false, extra: Record<string, string> = {},
): string {
  const p = w.params ?? {}
  const key = p.variant ? `result.engineNotes.${w.code}.${p.variant}` : `result.engineNotes.${w.code}`
  const params = {
    flow: p.flow,
    configuration: p.configuration,
    situation: p.situation,
    chapter: chapterName(t, p.chapter),
    declared: chapterName(t, p.declared),
    ...extra,
  }
  // guided mode: a plain wording where one exists (UX round 4, P7-02; round 6,
  // P2-11), with every parameter (the chapter of the case sector was missing)
  if (plain) {
    const plainKey = key.replace('result.engineNotes.', 'result.engineNotesPlain.')
    // no "§24" in the guided register: the chapter by its name only
    const chapter = params.chapter?.replace(/^§\d+\s*/, '')
    const text = t(plainKey, { ...params, chapter, defaultValue: '' })
    if (text) return text
  }
  return t(key, { ...params, defaultValue: w.message })
}
