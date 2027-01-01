import {
  Suspense,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { SiteFooter } from './pages/HomePage'
import { FooterMark, NavTabIcon } from './ui/playful'
import { ErrorBoundary, Loading } from './ui/Feedback'
import { I18nProvider, useI18n } from './i18n/I18nProvider'
import { LanguageSwitcher } from './ui/LanguageSwitcher'
import { ThemeSwitcher } from './ui/ThemeSwitcher'
import { Link, useLocation } from './routing/router'
import type { LocaleCode } from './i18n/locales'
import { getPostByRouteParam, isGuidePost } from './blog/posts'
import { applyTheme, readStoredTheme, type AppTheme } from './theme'

/**
 * Theme state.
 *
 * The first render always reports the default theme, because that is what the
 * prerenderer emits. The real theme is already on `<html>` before React loads —
 * the inline script in the document head applies it from `localStorage` — so
 * nothing flashes; this hook only syncs React's copy afterwards so the switcher's
 * label and `aria-selected` are right.
 */
function useTheme() {
  const [theme, setThemeState] = useState<AppTheme>('white-dwarf')

  useEffect(() => {
    setThemeState(readStoredTheme())
  }, [])

  const setTheme = useCallback((next: AppTheme) => {
    setThemeState(next)
    applyTheme(next)
  }, [])

  return { theme, setTheme }
}

/** Scrolls to the top when the path changes. Query-only updates keep their place. */
function useScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
}

/**
 * App shell.
 *
 * Static site: every page renders from bundled data. Vike matches the URL and
 * passes the page in as `children`.
 */
function AppShell({ children }: { children: ReactNode }) {
  const { theme, setTheme } = useTheme()
  const { t, localizedPath, pathWithoutLocale } = useI18n()
  useScrollToTop()

  const postRouteParam = pathWithoutLocale.startsWith('/post/')
    ? pathWithoutLocale.slice('/post/'.length).split('/')[0]
    : null
  const activePost = postRouteParam ? getPostByRouteParam(postRouteParam) : undefined

  const reviewsActive =
    pathWithoutLocale === '/reviews' ||
    pathWithoutLocale.startsWith('/review/') ||
    pathWithoutLocale === '/reviews/gpu-cloud' ||
    pathWithoutLocale.startsWith('/best/') ||
    pathWithoutLocale.startsWith('/vs/')
  const guidesActive =
    pathWithoutLocale === '/posts' || (activePost ? isGuidePost(activePost) : false)
  const blogActive =
    pathWithoutLocale === '/blog' || (activePost ? !isGuidePost(activePost) : pathWithoutLocale.startsWith('/post/'))

  const navClass = (active: boolean) =>
    `app__header-nav-link${active ? ' app__header-nav-link--active' : ''}`

  const tabs = [
    {
      to: '/',
      label: t('nav.home'),
      active: pathWithoutLocale === '/',
      icon: <NavTabIcon id="home" />,
    },
    {
      to: '/reviews',
      label: t('review.reviews'),
      active: reviewsActive,
      icon: <NavTabIcon id="reviews" />,
    },
    {
      to: '/posts',
      label: t('nav.learn'),
      active: guidesActive,
      icon: <NavTabIcon id="guides" />,
    },
    {
      to: '/blog',
      label: t('nav.blog'),
      active: blogActive,
      icon: <NavTabIcon id="blog" />,
    },
    {
      to: '/about',
      label: t('nav.about'),
      active: pathWithoutLocale === '/about',
      icon: <NavTabIcon id="about" />,
    },
  ]

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        {t('nav.skipToContent')}
      </a>

      <header className="app__header">
        <div className="app__header-bar">
          <div className="app__header-brand">
            <Link to={localizedPath('/')} className="app__title-link">
              <FooterMark className="app__brand-mark" />
              <p className="app__title">Infovinci</p>
            </Link>
          </div>
          <nav className="app__header-nav" aria-label="Primary navigation">
            {tabs.map((tab) => (
              <Link
                key={tab.to}
                to={localizedPath(tab.to)}
                className={navClass(tab.active)}
                aria-current={tab.active ? 'page' : undefined}
              >
                <span className="app__tab-icon">{tab.icon}</span>
                <span className="app__tab-label">{tab.label}</span>
              </Link>
            ))}
          </nav>
          <div className="app__header-rail">
            <LanguageSwitcher />
            <ThemeSwitcher theme={theme} onTheme={setTheme} />
          </div>
        </div>
      </header>

      <div className="app__content">
        <main className="app__main" id="main">
          <ErrorBoundary>
            <Suspense fallback={<Loading label={t('state.loadingPage')} />}>{children}</Suspense>
          </ErrorBoundary>
        </main>
      </div>

      <SiteFooter />
    </div>
  )
}

export default function App({
  initialLocale,
  children,
}: {
  initialLocale?: LocaleCode
  children: ReactNode
}) {
  return (
    <I18nProvider initialLocale={initialLocale}>
      <AppShell>{children}</AppShell>
    </I18nProvider>
  )
}
