import { useEffect } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { LOCALES, DEFAULT_LOCALE, type LocaleCode } from '../i18n/locales'

/**
 * Per-route document metadata, locale-aware.
 *
 * Emits a canonical for the current locale plus `hreflang` alternates for every
 * supported language, so search engines serve the right language to the right
 * reader instead of treating translations as duplicate content.
 *
 * This is a client-rendered SPA, so tags are injected at runtime. Google
 * executes JavaScript; most social scrapers do not. Before launch, prerender
 * these routes so the tags exist in the served HTML.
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

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel: string, href: string, hreflang?: string) {
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`
  let el = document.head.querySelector<HTMLLinkElement>(selector)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    if (hreflang) el.setAttribute('hreflang', hreflang)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/** Full URL for a path in a given locale. */
export function localeUrl(path: string, code: LocaleCode): string {
  if (code === DEFAULT_LOCALE) return `${SITE_URL}${path}`
  return path === '/' ? `${SITE_URL}/${code}` : `${SITE_URL}/${code}${path}`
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

  useEffect(() => {
    const fullTitle = documentTitle(title)
    const url = localeUrl(path, locale)
    const ogImage = image
      ? image.startsWith('http')
        ? image
        : `${SITE_URL}${image}`
      : `${SITE_URL}/logo512.png`

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    upsertLink('canonical', url)

    // hreflang: one alternate per locale, plus x-default for the unprefixed form.
    for (const l of LOCALES) {
      upsertLink('alternate', localeUrl(path, l.code), l.htmlLang)
    }
    upsertLink('alternate', `${SITE_URL}${path}`, 'x-default')

    // Robots: filtered or missing pages must not be indexed, or they compete
    // with the canonical page for the same query.
    upsertMeta('name', 'robots', noIndex ? 'noindex,follow' : 'index,follow,max-image-preview:large')

    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:locale', localeMeta.htmlLang)
    upsertMeta('property', 'og:image', ogImage)
    upsertMeta('property', 'og:image:width', '512')
    upsertMeta('property', 'og:image:height', '512')
    if (type === 'article' && publishedTime) {
      upsertMeta('property', 'article:published_time', publishedTime)
    }

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', ogImage)

    // JSON-LD is replaced wholesale per navigation so stale data never stacks.
    document.head.querySelector('script[data-seo-jsonld]')?.remove()
    if (jsonLd) {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.setAttribute('data-seo-jsonld', 'true')
      script.textContent = JSON.stringify(jsonLd)
      document.head.appendChild(script)
    }

    return () => {
      document.head.querySelector('script[data-seo-jsonld]')?.remove()
    }
  }, [title, description, path, jsonLd, locale, localeMeta, image, type, publishedTime, noIndex])

  return null
}
