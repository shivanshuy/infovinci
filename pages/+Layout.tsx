import type { ReactNode } from 'react'
import { usePageContext } from 'vike-react/usePageContext'
import App from '../src/App'
import { DEFAULT_LOCALE, isLocaleCode } from '../src/i18n/locales'
import '../src/style.css'
import '../src/ui/ui.css'
import '../src/ui/feedback.css'
import '../src/affiliate/affiliate.css'
import '../src/pages/home.css'
import '../src/pages/content.css'
import '../src/mockup.css'
import '../src/polish.css'
import '../src/responsive.css'

export function Layout({ children }: { children: ReactNode }) {
  const pageContext = usePageContext()
  const locale = isLocaleCode(pageContext.locale) ? pageContext.locale : DEFAULT_LOCALE
  return <App initialLocale={locale}>{children}</App>
}
