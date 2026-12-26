import type { PageContext } from 'vike/types'
import { DEFAULT_LOCALE, LOCALES_BY_CODE, isLocaleCode } from '../src/i18n/locales'

export default function lang(pageContext: PageContext): string {
  const locale = isLocaleCode(pageContext.locale) ? pageContext.locale : DEFAULT_LOCALE
  return LOCALES_BY_CODE[locale].htmlLang
}
