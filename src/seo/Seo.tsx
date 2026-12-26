import { useEffect } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { LOCALES, DEFAULT_LOCALE, type LocaleCode } from '../i18n/locales'

/**
 * Per-route document metadata, locale-aware.
 *
 * Renders real `<title>`, `<meta>`, and `<link>` elements instead of mutating
 * `document.head` in an effect. React 19 hoists these into `<head>` during
 * render, on the server and in the browser alike, which means:
 *
 *   1. A prerendered page ships its metadata in the served HTML, so crawlers
 *      and social scrapers that never execute JavaScript still see it.
 *   2. A client-side navigation updates the same tags through React, so the
 *      two paths cannot drift apart.
 *
 * Emits a canonical for the current locale plus `hreflang` alternates for every
 * supported language, so search engines serve the right language to the right
 * reader instead of treating translations as duplicate content.
 */
export type SeoProps = {
  title: string
  description: string
  /** Path without a locale prefix, e.g. `/products`. */
  path: string
  /** Optional JSON-LD object. */
  jsonLd?: Record<string, unknown> | null
  /** Absolute or root-relative image URL for social cards. */
  image?: string
  /** `article` for reviews and guides, `website` for indexes. */
  type?: 'website' | 'article'
  /** ISO date, emitted as `article:published_time` when `type` is article. */
  publishedTime?: string
  /** When true, adds `noindex` — used for 404s and filtered duplicates. */
  noIndex?: boolean
}

const SITE_NAME = 'Infovinci'
export const SITE_URL =
  (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ??
  'https://infovinci.com'

/** Browser tabs truncate from the right, so the brand has to lead. */
export function documentTitle(title: string): string {
  const trimmed = title.trim()
  if (!trimmed) return SITE_NAME
  if (trimmed === SITE_NAME || trimmed.startsWith(`${SITE_NAME} —`) || trimmed.startsWith(`${SITE_NAME} -`)) {
    return trimmed
  }
  const withoutSuffix = trimmed.replace(new RegExp(`\\s+[—-]\\s+${SITE_NAME}$`), '')
  return `${SITE_NAME} — ${withoutSuffix}`
}

/** Full URL for a path in a given locale. */
export function localeUrl(path: string, code: LocaleCode): string {
  if (code === DEFAULT_LOCALE) return `${SITE_URL}${path}`
  return path === '/' ? `${SITE_URL}/${code}` : `${SITE_URL}/${code}${path}`
}

function socialImage(image: string | undefined): string {
  if (!image) return `${SITE_URL}/logo512.png`
  return image.startsWith('http') ? image : `${SITE_URL}${image}`
}

/**
 * Removes head tags left behind by the previous route.
 *
 * React 19 hoists `<title>`, `<meta>`, and `<link>` into `<head>` during render,
 * which is what makes prerendering work. On a client-side navigation it appends
 * the new route's tags but does not retire the old ones, so a visitor who moves
 * from a guide to an index ends up with two `<title>` elements and two
 * canonicals. Browsers use the first, which would be the stale one.
 *
 * Rather than trusting removal to the framework, each tag is checked against
 * what this render expects and any leftover is deleted. The function is
 * idempotent: running it twice changes nothing.
 */
function reconcileHead(expected: {
  title: string
  description: string
  canonical: string
  alternates: Set<string>
  metas: Map<string, string>
}) {
  for (const el of document.head.querySelectorAll('title')) {
    if (el.textContent !== expected.title) el.remove()
  }

  for (const el of document.head.querySelectorAll<HTMLMetaElement>('meta[name="description"]')) {
    if (el.content !== expected.description) el.remove()
  }

  for (const el of document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]')) {
    if (el.getAttribute('href') !== expected.canonical) el.remove()
  }

  for (const el of document.head.querySelectorAll<HTMLLinkElement>('link[rel="alternate"]')) {
    const href = el.getAttribute('href') ?? ''
    if (!expected.alternates.has(href)) el.remove()
  }

  for (const el of document.head.querySelectorAll<HTMLMetaElement>('meta[name], meta[property]')) {
    const key = el.getAttribute('name') ?? el.getAttribute('property') ?? ''
    const want = expected.metas.get(key)
    if (want !== undefined && el.content !== want) el.remove()
  }
}

export function Seo({
  title,
  description,
  path,
  jsonLd,
  image,
  type = 'website',
  publishedTime,
  noIndex,
}: SeoProps) {
  const { locale, localeMeta } = useI18n()

  const fullTitle = documentTitle(title)
  const url = localeUrl(path, locale)
  const ogImage = socialImage(image)
  const robots = noIndex ? 'noindex,follow' : 'index,follow,max-image-preview:large'

  // After the browser has painted, retire any head tag belonging to the route we
  // just left. Declared before the early return so the hook order is stable.
  useEffect(() => {
    reconcileHead({
      title: fullTitle,
      description,
      canonical: url,
      alternates: new Set(LOCALES.map((l) => localeUrl(path, l.code))),
      metas: new Map([
        ['description', description],
        ['robots', robots],
        ['og:title', fullTitle],
        ['og:description', description],
        ['og:url', url],
        ['og:image', ogImage],
        ['twitter:title', fullTitle],
        ['twitter:description', description],
        ['twitter:image', ogImage],
      ]),
    })
  }, [fullTitle, description, url, ogImage, robots, path])

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* One alternate per locale, plus x-default for the unprefixed form. */}
      {LOCALES.map((l) => (
        <link
          key={`alt-${l.code}`}
          rel="alternate"
          hrefLang={l.htmlLang}
          href={localeUrl(path, l.code)}
        />
      ))}
      <link rel="alternate" hrefLang="x-default" href={`${SITE_URL}${path}`} />

      {/* Filtered or missing pages must not be indexed, or they compete with
          the canonical page for the same query. */}
      <meta name="robots" content={robots} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content={localeMeta.htmlLang} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:image:width" content="512" />
      <meta property="og:image:height" content="512" />
      {type === 'article' && publishedTime ? (
        <meta property="article:published_time" content={publishedTime} />
      ) : null}

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured data. A `<script type="application/ld+json">` stays where
          it is rendered, which is valid — search engines read JSON-LD anywhere
          in the document. Rendering it as an element means it unmounts cleanly
          on navigation instead of needing manual removal. */}
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      ) : null}
    </>
  )
}
