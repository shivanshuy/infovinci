import { lazy, Suspense, useEffect, useMemo, useState, type ReactNode } from 'react'
import { NavLink, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { NotFoundPage } from './pages/NotFoundPage'
import { HomePage, SiteFooter } from './pages/HomePage'
import { AboutPage, DisclosurePage } from './pages/StaticPages'
import { ContentPage } from './pages/ContentPage'
import { ReviewPage, ReviewCategoryPage, ReviewsPage } from './pages/ReviewsPage'
import { GuidesPage } from './pages/GuidesPage'
import { ErrorBoundary, Loading } from './ui/Feedback'
import { I18nProvider, useI18n, withLocale } from './i18n/I18nProvider'
import { LanguageSwitcher } from './ui/LanguageSwitcher'
import { ThemeSwitcher } from './ui/ThemeSwitcher'
import { LOCALE_CODES } from './i18n/locales'
import { applyTheme, readStoredTheme, type AppTheme } from './theme'

/**
 * Article guides pull in `three.js`, which is over half the bundle. Loading them
 * lazily keeps the money pages fast, which matters because LCP is the metric
 * most sites fail and speed has a measured effect on conversion.
 */
const LazyPostPage = lazy(() =>
  import('./pages/PostPage').then((m) => ({ default: m.PostPage })),
)
const LazyBestPage = lazy(() =>
  import('./pages/AffiliatePages').then((m) => ({ default: m.BestPage })),
)
const LazyVersusPage = lazy(() =>
  import('./pages/AffiliatePages').then((m) => ({ default: m.VersusPage })),
)
const LazyGuidePage = lazy(() =>
  import('./pages/AffiliatePages').then((m) => ({ default: m.GuidePage })),
)

function useTheme() {
  const [theme, setTheme] = useState<AppTheme>(() => readStoredTheme())

  useEffect(() => {
    applyTheme(theme)
  }, [theme])

  return { theme, setTheme }
}

/**
 * Scrolls to the top on route change.
 *
 * Only needed because the app no longer traps scrolling in an inner container —
 * with document scrolling the browser handles this, but React Router keeps the
 * old position on push navigations.
 */
function useScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
}

/**
 * Legacy `/products` redirect.
 *
 * The Products page was merged into Reviews because two hubs made the nav say
 * the same thing twice. Old links and any indexed URLs still land somewhere
 * useful instead of a 404.
 */
function ProductsRedirect() {
  const { locale } = useI18n()
  return <Navigate to={withLocale('/reviews', locale)} replace />
}

/**
 * Route definitions, mounted twice: once bare (default locale) and once per
 * non-default locale with a prefix.
 *
 * This is explicit rather than using a `/:locale/*` wildcard because a wildcard
 * competes with real paths — `/reviews` would match it with `locale="reviews"`,
 * and the page would 404. Enumerating keeps every path unambiguous.
 */
const ROUTE_DEFS: { path: string; element: ReactNode }[] = [
  { path: '/', element: <HomePage /> },
  { path: '/posts', element: <GuidesPage /> },
  { path: '/post/:id', element: <LazyPostPage /> },
  { path: '/reviews', element: <ReviewsPage /> },
  { path: '/reviews/:category', element: <ReviewCategoryPage /> },
  { path: '/review/:slug', element: <ReviewPage /> },
  { path: '/products', element: <ProductsRedirect /> },
  { path: '/best/:slug', element: <LazyBestPage /> },
  { path: '/vs/:pair', element: <LazyVersusPage /> },
  { path: '/guides/:slug', element: <LazyGuidePage /> },
  { path: '/about', element: <AboutPage /> },
  { path: '/disclosure', element: <DisclosurePage /> },
  { path: '/p/:slug', element: <ContentPage /> },
]

/** The route table for both bare and locale-prefixed paths. */
function AppRoutes() {
  const { t } = useI18n()

  const routes = useMemo(() => {
    const built: { key: string; path: string; element: ReactNode }[] = []

    // Default locale: no prefix.
    for (const def of ROUTE_DEFS) {
      built.push({ key: `bare${def.path}`, path: def.path, element: def.element })
    }

    // Other locales: prefixed, e.g. `/de/reviews`.
    for (const code of LOCALE_CODES) {
      if (code === 'en') continue
      for (const def of ROUTE_DEFS) {
        const path = def.path === '/' ? `/${code}` : `/${code}${def.path}`
        built.push({ key: `${code}${def.path}`, path, element: def.element })
      }
    }

    return built
  }, [])

  return (
    <ErrorBoundary>
      <Suspense fallback={<Loading label={t('state.loadingPage')} />}>
        <Routes>
          {routes.map((r) => (
            <Route key={r.key} path={r.path} element={r.element} />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}

/**
 * App shell.
 *
 * Static site: every page renders from bundled data. There is no API call and no
 * chat panel — the Python backend in `infovinci-serve` is kept in the repo for
 * later, but the UI does not depend on it.
 */
function AppShell() {
  const { theme, setTheme } = useTheme()
  const { t, localizedPath, pathWithoutLocale } = useI18n()
  useScrollToTop()

  const reviewsActive =
    pathWithoutLocale === '/reviews' ||
    pathWithoutLocale.startsWith('/review/') ||
    pathWithoutLocale === '/reviews/gpu-cloud' ||
    pathWithoutLocale.startsWith('/best/') ||
    pathWithoutLocale.startsWith('/vs/')
  const guidesActive =
    pathWithoutLocale === '/posts' || pathWithoutLocale.startsWith('/post/')

  const navClass = (active: boolean) =>
    `app__header-nav-link${active ? ' app__header-nav-link--active' : ''}`
  const navLinkClass = ({ isActive }: { isActive: boolean }) => navClass(isActive)

  return (
    <div className="app">
      <a className="skip-link" href="#main">
        {t('nav.skipToContent')}
      </a>

      <header className="app__header">
        <div className="app__header-bar">
          <div className="app__header-brand">
            <NavLink to={localizedPath('/')} className="app__title-link">
              <p className="app__title">Infovinci</p>
            </NavLink>
          </div>
          <nav className="app__header-nav" aria-label="Primary navigation">
            <NavLink to={localizedPath('/')} end className={navLinkClass}>
              {t('nav.home')}
            </NavLink>
            <NavLink
              to={localizedPath('/reviews')}
              end
              className={navClass(reviewsActive)}
              aria-current={reviewsActive ? 'page' : undefined}
            >
              {t('review.reviews')}
            </NavLink>
            <NavLink
              to={localizedPath('/posts')}
              className={navClass(guidesActive)}
              aria-current={guidesActive ? 'page' : undefined}
            >
              {t('nav.learn')}
            </NavLink>
            <NavLink to={localizedPath('/about')} className={navLinkClass}>
              {t('nav.about')}
            </NavLink>
          </nav>
          <div className="app__header-rail">
            <LanguageSwitcher />
            <ThemeSwitcher theme={theme} onTheme={setTheme} />
          </div>
        </div>
      </header>

      <div className="app__content">
        <main className="app__main" id="main">
          <AppRoutes />
        </main>
      </div>

      <SiteFooter />
    </div>
  )
}

export default function App() {
  return (
    <I18nProvider>
      <AppShell />
    </I18nProvider>
  )
}
