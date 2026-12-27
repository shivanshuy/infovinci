import { useEffect } from 'react'
import { useConfig } from 'vike-react/useConfig'
import { useI18n } from '../i18n/I18nProvider'
import { LOCALES, DEFAULT_LOCALE, type LocaleCode } from '../i18n/locales'

/**
 * Per-route document metadata, locale-aware.
 *
 * The tags have to reach `<head>` in the *served* HTML, because crawlers and
 * social scrapers read the file before any JavaScript runs. React 19 hoists
 * `<title>` and `<meta>` when it renders in the browser, but `renderToString`
 * — which Vike uses for prerendering — does not hoist: anything returned here
 * would be serialized inside `<div id="root">`, in the body. Google tolerates a
 * body title, but it is not the documented contract, and `<link rel=canonical>`
 * in the body is ignored outright.
 *
 * So the tags are registered through Vike's `Head` config, which Vike renders
 * into `<head>`. Title and description go through `title`/`description`, which
 * vike-react already emits in `<head>` and re-applies on client navigation.
 *
 * Client-side navigation is the second path: Vike renders `<head>` once, so a
 * later route must patch the tags itself. `applyHeadTags` upserts exactly the
 * tags this route wants and deletes the ones it no longer wants, which keeps
 * canonicals and `hreflang` alternates from stacking up as a visitor moves
 * around the site.
 */
export type SeoProps = {
  title: string
  description: string
  /** Path without a locale prefix, e.g. `/reviews`. */
  path: string
  /** Optional JSON-LD object. */
  jsonLd?: Record<string, unknown> | null
  /** Absolute or root-relative image URL for social cards. */
  image?: string
  /** `article` for reviews and guides, `website` for indexes. */
  type?: 'website' | 'article'
  /** ISO date, emitted as `article:published_time` when `type` is article. */
  publishedTime?: string
  /**
   * Focus and related search terms.
   *
   * Google has ignored `<meta name="keywords">` since 2009, so this is not a
   * ranking lever and its absence would cost nothing in search. It is emitted
   * for the tools and site-search boxes that still read it, and to keep the
   * intended terms recorded next to the content they describe.
   */
  keywords?: string[]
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
 * Trims a description to what a search result actually shows.
 *
 * Google renders roughly 155–160 characters on desktop and less on a phone;
 * anything past that is cut mid-word with an ellipsis. Article summaries in the
 * content files run long (some past 200 characters), so the cut is made here
 * once rather than asking every content file to fit. The break is on a word
 * boundary so the snippet never ends in a partial word.
 */
export function metaDescription(text: string, max = 155): string {
  const clean = text.replace(/\s+/g, ' ').trim()
  if (clean.length <= max) return clean
  const cut = clean.slice(0, max)
  const lastSpace = cut.lastIndexOf(' ')
  const trimmed = (lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut).replace(
    /[\s,;:—–-]+$/,
    '',
  )
  return `${trimmed}…`
}

type HeadTag = {
  tag: 'meta' | 'link' | 'script'
  attrs: Record<string, string>
  content?: string
}

/**
 * Stable key for a tag: two tags with the same key describe the same slot, so
 * the newer value replaces the older one instead of sitting beside it.
 */
function tagKey(tag: HeadTag): string {
  if (tag.tag === 'link') {
    const rel = tag.attrs.rel ?? ''
    if (rel === 'alternate') return `link:alternate:${tag.attrs.hreflang ?? ''}`
    return `link:${rel}`
  }
  if (tag.tag === 'meta') return `meta:${tag.attrs.name ?? tag.attrs.property ?? ''}`
  return 'script:jsonld'
}

/**
 * Elements this component owns. Anything else in `<head>` is left alone.
 *
 * `og:title` and `og:description` are deliberately absent: vike-react emits
 * them from the `title`/`description` config and re-applies them on navigation,
 * so claiming them here would produce two of each.
 */
const MANAGED = [
  'link[rel="canonical"]',
  'link[rel="alternate"][hreflang]',
  'meta[name="robots"]',
  'meta[name="keywords"]',
  'meta[property="og:type"]',
  'meta[property="og:site_name"]',
  'meta[property="og:url"]',
  'meta[property="og:locale"]',
  'meta[property="og:image"]',
  'meta[property="og:image:width"]',
  'meta[property="og:image:height"]',
  'meta[property="article:published_time"]',
  'meta[name^="twitter:"]',
  'script[data-seo-jsonld]',
].join(', ')

function keyOfElement(el: Element): string {
  if (el.tagName === 'SCRIPT') return 'script:jsonld'
  if (el.tagName === 'LINK') {
    const rel = el.getAttribute('rel') ?? ''
    if (rel === 'alternate') return `link:alternate:${el.getAttribute('hreflang') ?? ''}`
    return `link:${rel}`
  }
  return `meta:${el.getAttribute('name') ?? el.getAttribute('property') ?? ''}`
}

/**
 * Makes `<head>` match `tags`.
 *
 * Idempotent, so running it twice — or after a route change — converges on the
 * same document. Removing first means a stale canonical from the previous route
 * cannot survive next to the new one.
 */
function applyHeadTags(tags: HeadTag[]) {
  const head = document.head
  const wanted = new Map(tags.map((tag) => [tagKey(tag), tag]))

  const existing = new Map<string, Element>()
  for (const el of head.querySelectorAll(MANAGED)) {
    const key = keyOfElement(el)
    // A duplicate can only come from an earlier render that already placed this
    // slot; keep the first and drop the rest.
    if (existing.has(key) || !wanted.has(key)) {
      el.remove()
      continue
    }
    existing.set(key, el)
  }

  for (const [key, tag] of wanted) {
    const node = existing.get(key) ?? head.appendChild(document.createElement(tag.tag))
    for (const [name, value] of Object.entries(tag.attrs)) node.setAttribute(name, value)
    if (tag.tag === 'script') node.textContent = tag.content ?? ''
    else if (tag.content !== undefined) node.setAttribute('content', tag.content)
  }
}

/** Renders a tag for Vike's `Head` config, which is serialized into `<head>`. */
function renderTag(tag: HeadTag, key: string) {
  if (tag.tag === 'script') {
    return (
      <script
        key={key}
        type="application/ld+json"
        data-seo-jsonld="true"
        dangerouslySetInnerHTML={{ __html: tag.content ?? '' }}
      />
    )
  }
  return <tag.tag key={key} {...tag.attrs} {...(tag.content !== undefined ? { content: tag.content } : {})} />
}

export function Seo({
  title,
  description,
  path,
  jsonLd,
  image,
  type = 'website',
  publishedTime,
  keywords,
  noIndex,
}: SeoProps) {
  const { locale, localeMeta } = useI18n()
  const config = useConfig()

  const fullTitle = documentTitle(title)
  const url = localeUrl(path, locale)
  const ogImage = socialImage(image)
  const robots = noIndex ? 'noindex,follow' : 'index,follow,max-image-preview:large'
  // Article summaries can run past what a result snippet shows; the cut belongs
  // here so every page gets a description that fits.
  const summary = metaDescription(description)

  const tags: HeadTag[] = [
    { tag: 'link', attrs: { rel: 'canonical', href: url } },

    // One alternate per locale, plus x-default for the unprefixed form.
    ...LOCALES.map((l) => ({
      tag: 'link' as const,
      attrs: {
        rel: 'alternate',
        hreflang: l.htmlLang,
        href: localeUrl(path, l.code),
      },
    })),
    {
      tag: 'link',
      attrs: { rel: 'alternate', hreflang: 'x-default', href: `${SITE_URL}${path}` },
    },

    // Filtered or missing pages must not be indexed, or they compete with the
    // canonical page for the same query.
    { tag: 'meta', attrs: { name: 'robots' }, content: robots },

    // Emitted for the tools that still read it; not a Google ranking signal.
    ...(keywords && keywords.length > 0
      ? [{ tag: 'meta' as const, attrs: { name: 'keywords' }, content: keywords.join(', ') }]
      : []),

    { tag: 'meta', attrs: { property: 'og:type' }, content: type },
    { tag: 'meta', attrs: { property: 'og:site_name' }, content: SITE_NAME },
    { tag: 'meta', attrs: { property: 'og:url' }, content: url },
    { tag: 'meta', attrs: { property: 'og:locale' }, content: localeMeta.htmlLang },
    { tag: 'meta', attrs: { property: 'og:image' }, content: ogImage },
    { tag: 'meta', attrs: { property: 'og:image:width' }, content: '512' },
    { tag: 'meta', attrs: { property: 'og:image:height' }, content: '512' },
    ...(type === 'article' && publishedTime
      ? [{ tag: 'meta' as const, attrs: { property: 'article:published_time' }, content: publishedTime }]
      : []),

    { tag: 'meta', attrs: { name: 'twitter:card' }, content: 'summary_large_image' },
    { tag: 'meta', attrs: { name: 'twitter:title' }, content: fullTitle },
    { tag: 'meta', attrs: { name: 'twitter:description' }, content: summary },
    { tag: 'meta', attrs: { name: 'twitter:image' }, content: ogImage },

    ...(jsonLd
      ? [{ tag: 'script' as const, attrs: { type: 'application/ld+json' }, content: JSON.stringify(jsonLd) }]
      : []),
  ]

  // `title`, `description`, `og:title`, and `og:description` are emitted by
  // vike-react in `<head>`, and re-applied through `document.title` on
  // navigation. Registering them here as well would duplicate all four.
  config({
    title: fullTitle,
    description: summary,
    Head: tags.map((tag, index) => renderTag(tag, `seo-${index}`)),
  })

  // The keys alone decide what belongs here, so the effect only reruns when the
  // set of slots or a value actually changes.
  const signature = JSON.stringify(tags)
  useEffect(() => {
    applyHeadTags(JSON.parse(signature) as HeadTag[])
  }, [signature])

  return null
}
