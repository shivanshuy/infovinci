import { v5 as uuidv5 } from 'uuid'
import type { RichArticleDoc } from '../article/types'
import { BUNDLED_ARTICLES } from '../article/registry'
import { CONTENT_GUIDES } from '../content/load'
import type { ContentGuide } from '../content/types'
import { rememberGuideCategory } from '../data/guideCategories'

/** Namespace UUID for deterministic ids for bundled posts (optional offline fallback). */
export const STATIC_POST_ID_NAMESPACE = 'a8f5f167-f44e-4c55-9b8d-3c8e2f1a9b0c'

/**
 * Slugs that belong to the Guides section (`/posts`).
 *
 * Everything else — all bundled technical articles and any other content
 * not listed here — lives in the Blog (`/blog`).
 * Detail URLs stay `/post/<slug>` for both so existing indexed URLs keep working.
 */
export const GUIDE_SLUGS = new Set([
  'start-affiliate-marketing-in-10-minutes',
  'keyword-research-free-tools',
  'seo-for-react-vite-affiliate-sites',
])

export function isGuideSlug(slug: string): boolean {
  return GUIDE_SLUGS.has(slug)
}

export function isGuidePost(post: Pick<BlogPost, 'slug'>): boolean {
  return isGuideSlug(post.slug)
}

export type BlogPost = {
  /** Present when loaded from API or when using static fallback with stable ids. */
  id?: string
  slug: string
  title: string
  dateISO: string
  category: string
  summary: string
  /** Plain text when structured body is absent. */
  body: string
  imageVariant: 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
  /** Structured long-form content (blocks: text, code, images, …). */
  richDoc?: RichArticleDoc
  seoTitle?: string
  seoDescription?: string
  seoImage?: string
  /** Focus and related search terms, emitted as `<meta name="keywords">`. */
  seoKeywords?: string[]
  offerId?: string
  relatedReviewSlug?: string
  guideCategory?: string
  faq?: { q: string; a: string }[]
}

function summarizeArticle(doc: RichArticleDoc): string {
  const usable = (value: string) => {
    const s = value.replace(/\s+/g, ' ').trim()
    return s && s !== '<>' ? s : ''
  }
  const lead = usable(doc.text ?? '')
  if (lead.length >= 80) {
    return lead.length > 220 ? `${lead.slice(0, 217)}…` : lead
  }
  const firstText = doc.contents?.find(
    (c) => c.type === 'text' && usable((c as { text?: string }).text ?? ''),
  ) as { type: 'text'; text: string } | undefined
  const s = usable(firstText?.text ?? lead)
  return s.length > 220 ? `${s.slice(0, 217)}…` : s || doc.header
}

function variantForSlug(slug: string): BlogPost['imageVariant'] {
  let h = 0
  for (let i = 0; i < slug.length; i++) {
    h = (h + slug.charCodeAt(i) * (i + 3)) % 9
  }
  return (h + 1) as BlogPost['imageVariant']
}

export function stablePostIdFromSlug(slug: string): string {
  return uuidv5(slug, STATIC_POST_ID_NAMESPACE)
}

export const POSTS: BlogPost[] = BUNDLED_ARTICLES.map(({ slug, dateISO, doc }) => ({
  id: stablePostIdFromSlug(slug),
  slug,
  title: doc.header,
  dateISO,
  category: isGuideSlug(slug) ? 'Guide' : 'Article',
  summary: summarizeArticle(doc),
  body: '',
  imageVariant:
    slug === 'edge-stack' ? 5 : slug === 'pii-in-agents' ? 7 : slug === 'a2a' ? 8 : slug === 'a2ui' ? 9 : variantForSlug(slug),
  richDoc: doc,
}))

function guideToDoc(guide: ContentGuide): RichArticleDoc {
  return {
    header: guide.title,
    text: guide.summary,
    contents: guide.sections.flatMap((section) => [
      { type: 'subHeader' as const, text: section.heading },
      { type: 'text' as const, text: section.body },
    ]),
  }
}

POSTS.push(
  ...CONTENT_GUIDES.map((guide) => ({
    id: stablePostIdFromSlug(guide.slug),
    slug: guide.slug,
    title: guide.title,
    dateISO: guide.dateISO,
    category: isGuideSlug(guide.slug) ? 'Guide' : 'Article',
    summary: guide.summary,
    body: '',
    imageVariant: variantForSlug(guide.slug),
    richDoc: guideToDoc(guide),
    seoTitle: guide.seoTitle,
    seoDescription: guide.seoDescription,
    seoImage: guide.seoImage,
    seoKeywords: guide.seoKeywords,
    offerId: guide.offerId,
    relatedReviewSlug: guide.relatedReviewSlug,
    guideCategory: guide.category,
    faq: guide.faq,
  })),
)

for (const guide of CONTENT_GUIDES) {
  rememberGuideCategory(guide.slug, guide.category)
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug)
}

/** Resolve `/post/:id` when `id` is a slug or a stable v5 id for bundled posts. */
export function getPostByRouteParam(routeId: string): BlogPost | undefined {
  const bySlug = getPostBySlug(routeId)
  if (bySlug) return bySlug
  return POSTS.find((p) => p.id === routeId)
}

export function postsByRecent(): BlogPost[] {
  return [...POSTS].sort((a, b) => b.dateISO.localeCompare(a.dateISO))
}

export type BlogPostWithId = BlogPost & { id: string }

export function staticPostsWithIds(): BlogPostWithId[] {
  return postsByRecent().map((p) => ({
    ...p,
    id: p.id ?? stablePostIdFromSlug(p.slug),
  }))
}

export function guidesWithIds(): BlogPostWithId[] {
  return staticPostsWithIds().filter((p) => isGuidePost(p))
}

export function blogPostsWithIds(): BlogPostWithId[] {
  return staticPostsWithIds().filter((p) => !isGuidePost(p))
}
