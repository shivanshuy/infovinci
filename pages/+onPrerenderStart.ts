import type { PrerenderContext } from 'vike/types'
import { DEFAULT_LOCALE, LOCALE_CODES } from '../src/i18n/locales'

/**
 * Write one HTML file per locale.
 *
 * Page hooks return unprefixed URLs. This duplicates each of those URLs for
 * Hindi, German, and Japanese, and leaves English on the bare path.
 */
export function onPrerenderStart(prerenderContext: PrerenderContext) {
  const pageContexts = []

  for (const pageContext of prerenderContext.pageContexts) {
    for (const locale of LOCALE_CODES) {
      const urlOriginal =
        locale === DEFAULT_LOCALE
          ? pageContext.urlOriginal
          : pageContext.urlOriginal === '/'
            ? `/${locale}`
            : `/${locale}${pageContext.urlOriginal}`

      pageContexts.push({
        ...pageContext,
        urlOriginal,
        locale,
      })
    }
  }

  return {
    prerenderContext: {
      pageContexts,
    },
  }
}
