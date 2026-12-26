/**
 * Sitemap and robots generator.
 *
 * Runs before `vite build` (via the `prebuild` script). It loads the app's own
 * data modules through Vite's module runner, so the sitemap can never drift from
 * the real route set — adding a review or a guide updates it on the next build.
 *
 * Output:
 *   public/sitemap.xml   every indexable URL, with hreflang alternates
 *   public/robots.txt    crawl rules plus the sitemap location
 *
 * Filtered views (`/reviews?category=…`) are excluded on purpose: they hold the
 * same content as the unfiltered page and would compete with it.
 */

import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { createServer } from 'vite'

const here = dirname(fileURLToPath(import.meta.url))
const root = join(here, '..')
const publicDir = join(root, 'public')

const SITE_URL = process.env.VITE_SITE_URL?.replace(/\/$/, '') ?? 'https://infovinci.com'

/** Locale prefixes that get their own URLs. `en` is the unprefixed default. */
const LOCALES = ['en', 'hi', 'de', 'ja']

/**
 * @typedef {object} Entry
 * @property {string} path
 * @property {'daily'|'weekly'|'monthly'|'yearly'} changefreq
 * @property {string} priority
 * @property {string} [lastmod]
 */

/** Loads the app's data modules through Vite, which understands TypeScript. */
async function loadData() {
  const server = await createServer({
    root,
    configFile: false,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  })

  try {
    const { REVIEWS } = await server.ssrLoadModule('/src/data/reviews.ts')
    const { REVIEW_CATEGORIES } = await server.ssrLoadModule(
      '/src/data/reviewCategories.ts',
    )
    const { MONEY_PAGES } = await server.ssrLoadModule('/src/data/moneyPages.ts')
    const { staticPostsWithIds } = await server.ssrLoadModule('/src/blog/posts.ts')
    const { hasAffiliatePrograms } = await server.ssrLoadModule('/src/data/providers.ts')
    const { hasOfferPrograms } = await server.ssrLoadModule('/src/content/offers.ts')
    const { CONTENT_PAGES } = await server.ssrLoadModule('/src/content/load.ts')
    return {
      REVIEWS,
      REVIEW_CATEGORIES,
      MONEY_PAGES,
      staticPostsWithIds,
      hasAffiliatePrograms,
      hasOfferPrograms,
      CONTENT_PAGES,
    }
  } finally {
    await server.close()
  }
}

/** Builds the URL list. */
function buildEntries({
  REVIEWS,
  REVIEW_CATEGORIES,
  MONEY_PAGES,
  staticPostsWithIds,
  hasAffiliatePrograms,
  hasOfferPrograms,
  CONTENT_PAGES,
}) {
  const today = new Date().toISOString().slice(0, 10)
  const liveReviewCategories = new Set(REVIEWS.map((review) => review.category))

  /** @type {Entry[]} */
  const entries = [
    { path: '/', changefreq: 'daily', priority: '1.0', lastmod: today },
    { path: '/reviews', changefreq: 'daily', priority: '0.9', lastmod: today },
    { path: '/posts', changefreq: 'weekly', priority: '0.8', lastmod: today },
    { path: '/about', changefreq: 'monthly', priority: '0.4' },
  ]

  if (hasAffiliatePrograms() || hasOfferPrograms()) {
    entries.push({ path: '/disclosure', changefreq: 'yearly', priority: '0.3' })
  }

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

function urlFor(path, locale) {
  if (locale === 'en') return `${SITE_URL}${path === '/' ? '' : path}`
  return `${SITE_URL}/${locale}${path === '/' ? '' : path}`
}

function renderSitemap(entries) {
  const urls = entries
    .map((entry) => {
      // Each canonical URL lists every language version, including itself, as
      // Google requires for hreflang clusters to be valid.
      const alternates = LOCALES.map(
        (locale) =>
          `    <xhtml:link rel="alternate" hreflang="${locale}" href="${urlFor(entry.path, locale)}"/>`,
      ).join('\n')

      return [
        '  <url>',
        `    <loc>${urlFor(entry.path, 'en')}</loc>`,
        entry.lastmod ? `    <lastmod>${entry.lastmod}</lastmod>` : null,
        `    <changefreq>${entry.changefreq}</changefreq>`,
        `    <priority>${entry.priority}</priority>`,
        alternates,
        '  </url>',
      ]
        .filter(Boolean)
        .join('\n')
    })
    .join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
}

function renderRobots() {
  return `# Infovinci
User-agent: *
Allow: /

# Filtered and parameterised views duplicate the canonical page.
Disallow: /reviews?*
Disallow: /posts?*

# Nothing behind these paths is public.
Disallow: /api/
Disallow: /agent/

Sitemap: ${SITE_URL}/sitemap.xml
`
}

const data = await loadData()
const entries = buildEntries(data)

writeFileSync(join(publicDir, 'sitemap.xml'), renderSitemap(entries), 'utf8')
writeFileSync(join(publicDir, 'robots.txt'), renderRobots(), 'utf8')

console.log(
  `sitemap.xml — ${entries.length} URLs × ${LOCALES.length} locales; robots.txt written`,
)
