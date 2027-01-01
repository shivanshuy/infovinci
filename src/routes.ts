/**
 * The canonical list of indexable routes.
 *
 * One source of truth for two consumers that must never disagree:
 *
 *   - `scripts/generate-sitemap.mjs` lists these URLs in `sitemap.xml`.
 *   - Vike pre-renders a static HTML file for each of them.
 *
 * If a URL were in the sitemap but not prerendered, Google would be pointed at
 * a blank SPA shell. Deriving both from this module makes that impossible.
 *
 * Locale expansion happens in `allRoutes()`: every route exists once bare (the
 * default locale) and once per additional locale with a prefix.
 */

import { REVIEWS } from './data/reviews'
import { REVIEW_CATEGORIES } from './data/reviewCategories'
import { MONEY_PAGES } from './data/moneyPages'
import { staticPostsWithIds } from './blog/posts'
import { CONTENT_PAGES } from './content/load'
import { DEFAULT_LOCALE, LOCALE_CODES, type LocaleCode } from './i18n/locales'

export type RouteEntry = {
  /** Path without a locale prefix. */
  path: string
  /** Sitemap hint. */
  changefreq: 'daily' | 'weekly' | 'monthly' | 'yearly'
  priority: string
  lastmod?: string
  /** Routes that must not be indexed are also not prerendered. */
  noIndex?: boolean
}

/** Every route in the default locale, in the order the sitemap should list it. */
export function baseRoutes(): RouteEntry[] {
  const today = new Date().toISOString().slice(0, 10)
  const liveReviewCategories = new Set(REVIEWS.map((review) => review.category))

  const entries: RouteEntry[] = [
    { path: '/', changefreq: 'daily', priority: '1.0', lastmod: today },
    { path: '/reviews', changefreq: 'daily', priority: '0.9', lastmod: today },
    { path: '/posts', changefreq: 'weekly', priority: '0.8', lastmod: today },
    { path: '/blog', changefreq: 'weekly', priority: '0.8', lastmod: today },
    { path: '/about', changefreq: 'monthly', priority: '0.4' },
    /*
     * Compliance pages are always in the sitemap, whether or not an affiliate
     * program is joined yet. An affiliate network checks these before it
     * approves an application, and a page that is hidden from search reads as a
     * page that does not exist. The wording inside adjusts to the truth; the
     * URL does not appear and disappear.
     */
    { path: '/disclosure', changefreq: 'yearly', priority: '0.3' },
    { path: '/contact', changefreq: 'yearly', priority: '0.3' },
    { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
  ]

  // Review category hubs. A category goes live as soon as it has a review.
  for (const cat of REVIEW_CATEGORIES) {
    if (!cat.live && !liveReviewCategories.has(cat.id)) continue
    entries.push({
      path: `/reviews/${cat.id}`,
      changefreq: 'weekly',
      priority: '0.8',
      lastmod: today,
    })
  }

  // Individual reviews — the highest-intent pages.
  for (const review of REVIEWS) {
    entries.push({
      path: `/review/${review.slug}`,
      changefreq: 'monthly',
      priority: '0.9',
      lastmod: review.reviewedOn,
    })
  }

  // Comparison and guide money pages.
  for (const page of MONEY_PAGES) {
    entries.push({
      path: page.path,
      changefreq: 'weekly',
      priority: '0.9',
      lastmod: page.updated,
    })
  }

  // Every bundled guide.
  for (const post of staticPostsWithIds()) {
    entries.push({
      path: `/post/${post.slug}`,
      changefreq: 'monthly',
      priority: '0.7',
      lastmod: post.dateISO,
    })
  }

  for (const page of CONTENT_PAGES) {
    entries.push({
      path: `/p/${page.slug}`,
      changefreq: 'monthly',
      priority: '0.5',
      lastmod: page.updated,
    })
  }

  return entries
}

/** Prefixes a path for a locale. The default locale stays unprefixed. */
export function pathForLocale(path: string, code: LocaleCode): string {
  if (code === DEFAULT_LOCALE) return path
  return path === '/' ? `/${code}` : `/${code}${path}`
}

/** Every prerenderable (locale, path) pair on the site. */
export function allRoutes(): { locale: LocaleCode; path: string; url: string }[] {
  const base = baseRoutes().filter((entry) => !entry.noIndex)
  const out: { locale: LocaleCode; path: string; url: string }[] = []
  for (const code of LOCALE_CODES) {
    for (const entry of base) {
      out.push({ locale: code, path: entry.path, url: pathForLocale(entry.path, code) })
    }
  }
  return out
}
