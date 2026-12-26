import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { useLocation, useNavigate } from '../routing/router'
import {
  DEFAULT_LOCALE,
  LOCALES_BY_CODE,
  detectLocale,
  isLocaleCode,
  type Locale,
  type LocaleCode,
} from './locales'
import type { MessageKey, Messages } from './messages/en'
import { en } from './messages/en'
import { hi } from './messages/hi'
import { de } from './messages/de'
import { ja } from './messages/ja'

/**
 * Locale is part of the URL, not just state.
 *
 * `/de/products` and `/products` are different addresses that render the same
 * page in different languages. That is what makes language deep-linkable and
 * shareable: a German reader can send a link that opens in German.
 *
 * The bare `/products` form always renders the default locale and carries
 * `hreflang` alternates, so search engines see one canonical set.
 */
const MESSAGES: Record<LocaleCode, Messages> = { en, hi, de, ja }

type I18nValue = {
  locale: LocaleCode
  localeMeta: Locale
  /** Translate a key, with optional `{placeholder}` values. */
  t: (key: MessageKey, vars?: Record<string, string | number>) => string
  /** Switch language, keeping the current page. */
  setLocale: (next: LocaleCode) => void
  /** The current path without a locale prefix. */
  pathWithoutLocale: string
  /** Build a path for a specific locale. */
  localizedPath: (path: string, code?: LocaleCode) => string
  /** All locales, for the switcher. */
  locales: Locale[]
}

const I18nContext = createContext<I18nValue | null>(null)

function interpolate(template: string, vars?: Record<string, string | number>) {
  if (!vars) return template
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = vars[key]
    return value === undefined ? match : String(value)
  })
}

/** Strips a leading locale segment from a pathname. */
export function stripLocale(pathname: string): { code: LocaleCode | null; path: string } {
  const segments = pathname.split('/')
  const first = segments[1]
  if (isLocaleCode(first)) {
    const rest = '/' + segments.slice(2).join('/')
    return { code: first, path: rest === '/' ? '/' : rest.replace(/\/$/, '') || '/' }
  }
  return { code: null, path: pathname }
}

/** Adds a locale prefix. The default locale stays unprefixed. */
export function withLocale(path: string, code: LocaleCode): string {
  if (code === DEFAULT_LOCALE) return path
  return path === '/' ? `/${code}` : `/${code}${path}`
}

export function I18nProvider({
  children,
  /**
   * Locale to use when the URL has no prefix.
   *
   * The prerenderer passes the locale of the page being built. Without this,
   * the provider would call `detectLocale()`, which reads `navigator` — absent
   * on the server, so every page would prerender in English regardless of the
   * URL it was generated for.
   */
  initialLocale,
}: {
  children: ReactNode
  initialLocale?: LocaleCode
}) {
  const location = useLocation()
  const navigate = useNavigate()

  // The URL is the source of truth. The pathname includes the locale prefix,
  // which Vike strips from the logical route before matching a page.
  const { code: urlCode, path: pathWithoutLocale } = stripLocale(location.pathname)

  const [fallback, setFallback] = useState<LocaleCode>(() =>
    urlCode ?? initialLocale ?? DEFAULT_LOCALE,
  )

  // Browser-language detection happens after hydration, never during it.
  //
  // `detectLocale()` reads `localStorage` and `navigator`, so running it in the
  // initial state would make the first client render disagree with the
  // prerendered HTML for any visitor whose stored or browser locale differs
  // from the page's. React would then discard and re-render the whole tree.
  // Deferring it to an effect keeps hydration exact. An unprefixed URL still
  // detects after hydration, even though the server passed English as the
  // initial locale.
  useEffect(() => {
    if (urlCode) return
    const detected = detectLocale()
    if (detected !== DEFAULT_LOCALE) setFallback(detected)
    // First paint only. Re-running this after a language switch would read the
    // previous stored locale and undo the choice the visitor just made.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (urlCode) {
      if (urlCode !== fallback) setFallback(urlCode)
      return
    }
    // An unprefixed URL is English unless the first-load detection above
    // already moved the fallback. A client navigation onto that URL must not
    // keep the previous page's language.
    if (fallback !== DEFAULT_LOCALE && window.localStorage.getItem('infovinci-locale') === DEFAULT_LOCALE) {
      setFallback(DEFAULT_LOCALE)
    }
  }, [urlCode, fallback])

  const locale: LocaleCode = urlCode ?? fallback
  const localeMeta = LOCALES_BY_CODE[locale]

  // Keep <html lang> and dir in sync for screen readers, hyphenation, and CSS.
  useEffect(() => {
    document.documentElement.setAttribute('lang', localeMeta.htmlLang)
    document.documentElement.setAttribute('dir', localeMeta.dir)
    window.localStorage.setItem('infovinci-locale', locale)
  }, [locale, localeMeta])

  const t = useCallback(
    (key: MessageKey, vars?: Record<string, string | number>) => {
      const table = MESSAGES[locale] ?? MESSAGES[DEFAULT_LOCALE]
      // Fall back to English per-key so a partially translated locale never
      // renders a raw key to a reader.
      const raw = table[key] ?? MESSAGES[DEFAULT_LOCALE][key] ?? key
      return interpolate(raw, vars)
    },
    [locale],
  )

  const localizedPath = useCallback(
    (path: string, code: LocaleCode = locale) => withLocale(path, code),
    [locale],
  )

  const setLocale = useCallback(
    (next: LocaleCode) => {
      setFallback(next)
      window.localStorage.setItem('infovinci-locale', next)
      // Preserve the current page and query so switching language is not a
      // navigation reset.
      navigate(
        { pathname: withLocale(pathWithoutLocale, next), search: location.search },
        { replace: true },
      )
    },
    [navigate, pathWithoutLocale, location.search],
  )

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      localeMeta,
      t,
      setLocale,
      pathWithoutLocale,
      localizedPath,
      locales: Object.values(LOCALES_BY_CODE),
    }),
    [locale, localeMeta, t, setLocale, pathWithoutLocale, localizedPath],
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>')
  return ctx
}

/** Convenience hook when only `t` is needed. */
export function useT() {
  return useI18n().t
}
