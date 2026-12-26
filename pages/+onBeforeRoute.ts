import type { PageContext } from 'vike/types'
import { modifyUrl } from 'vike/modifyUrl'
import { DEFAULT_LOCALE, isLocaleCode, type LocaleCode } from '../src/i18n/locales'

/**
 * Strip a non-default locale prefix before Vike matches a page.
 *
 * `/de/reviews` renders the reviews page with `locale: 'de'`. English stays
 * unprefixed, and `/en/...` is left alone so it 404s the same way it did before.
 */
export function onBeforeRoute(pageContext: PageContext) {
  const pathname = pathnameOf(pageContext.urlOriginal)
  const first = pathname.split('/')[1]
  const prefixed = isLocaleCode(first) && first !== DEFAULT_LOCALE
  const locale: LocaleCode = prefixed ? first : DEFAULT_LOCALE
  const pathnameWithoutLocale = prefixed
    ? pathname.slice(first.length + 1) || '/'
    : pathname

  return {
    pageContext: {
      locale,
      urlLogical: modifyUrl(pageContext.urlOriginal, {
        pathname: pathnameWithoutLocale,
      }),
    },
  }
}

function pathnameOf(url: string): string {
  if (url.startsWith('http')) return new URL(url).pathname
  return url.split('?')[0]?.split('#')[0] || '/'
}
