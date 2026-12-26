import type { LocaleCode } from '../src/i18n/locales'

declare global {
  namespace Vike {
    interface PageContext {
      locale?: LocaleCode
    }
  }
}

export {}
