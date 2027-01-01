/**
 * Sitemap and robots generator.
 *
 * Runs before `vite build` (via the `prebuild` script). The URL list comes from
 * `src/routes.ts`, which the Vike prerender hooks also read — so the
 * sitemap can never advertise a URL that was not prerendered, and adding a
 * review or a guide updates both on the next build.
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

/** Loads the app's route list through Vite, which understands TypeScript. */
async function loadRoutes() {
  const server = await createServer({
    root,
    configFile: false,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
  })

  try {
    const { baseRoutes } = await server.ssrLoadModule('/src/routes.ts')
    return baseRoutes()
  } finally {
    await server.close()
  }
}

function urlFor(path, locale) {
  if (locale === 'en') return `${SITE_URL}${path === '/' ? '' : path}`
  return `${SITE_URL}/${locale}${path === '/' ? '' : path}`
}

function renderSitemap(entries) {
  const urls = entries
    .filter((entry) => !entry.noIndex)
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

# Site search is unbounded and has no crawl value. Nothing links to it, so
# blocking it costs nothing.
Disallow: /*?q=
Disallow: /*&q=

# Filtered category views (/reviews?category=…, /posts?category=…, /blog?category=…) are
# deliberately *not* blocked. Each one serves the unfiltered page and carries a
# canonical pointing at it, so crawlers must be able to fetch them to see that
# canonical and consolidate them. Blocking a URL also blocks its canonical,
# which leaves duplicates stranded in the index.

# Nothing behind these paths is public.
Disallow: /api/
Disallow: /agent/

Sitemap: ${SITE_URL}/sitemap.xml
`
}

const entries = await loadRoutes()

writeFileSync(join(publicDir, 'sitemap.xml'), renderSitemap(entries), 'utf8')
writeFileSync(join(publicDir, 'robots.txt'), renderRobots(), 'utf8')

console.log(
  `sitemap.xml — ${entries.length} URLs × ${LOCALES.length} locales; robots.txt written`,
)
