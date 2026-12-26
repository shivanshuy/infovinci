/**
 * Supported locales.
 *
 * Adding a language is two steps:
 *   1. Add the code here with its metadata.
 *   2. Add `src/i18n/messages/<code>.ts` exporting the same shape as `en`.
 * Every route picks it up automatically — no other file needs editing.
 */

export type LocaleCode = 'en' | 'hi' | 'de' | 'ja'

export type Locale = {
  code: LocaleCode
  /** Name in the language itself, which is what a switcher should show. */
  nativeName: string
  /** Name in English, for `aria-label` and fallbacks. */
  englishName: string
  /** BCP 47 tag for `<html lang>` and `hreflang`. */
  htmlLang: string
  /** Text direction. Reserved for RTL locales such as `ar` or `he`. */
  dir: 'ltr' | 'rtl'
}

export const LOCALES: Locale[] = [
  { code: 'en', nativeName: 'English', englishName: 'English', htmlLang: 'en', dir: 'ltr' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', htmlLang: 'hi', dir: 'ltr' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', htmlLang: 'de', dir: 'ltr' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', htmlLang: 'ja', dir: 'ltr' },
]

export const DEFAULT_LOCALE: LocaleCode = 'en'

export const LOCALE_CODES = LOCALES.map((l) => l.code)

export const LOCALES_BY_CODE = Object.fromEntries(
  LOCALES.map((l) => [l.code, l]),
) as Record<LocaleCode, Locale>

export function isLocaleCode(value: string | null | undefined): value is LocaleCode {
  return !!value && (LOCALE_CODES as string[]).includes(value)
}

/**
 * Picks the best locale for a first-time visitor.
 *
 * Order: stored choice → browser preference → default. We only look at the
 * primary subtag, so `en-GB` matches `en`.
 */
export function detectLocale(): LocaleCode {
  if (typeof window === 'undefined') return DEFAULT_LOCALE

  const stored = window.localStorage.getItem('infovinci-locale')
  if (isLocaleCode(stored)) return stored

  const candidates = navigator.languages?.length
    ? navigator.languages
    : [navigator.language]

  for (const tag of candidates) {
    const primary = tag.toLowerCase().split('-')[0]
    if (isLocaleCode(primary)) return primary
  }

  return DEFAULT_LOCALE
}
