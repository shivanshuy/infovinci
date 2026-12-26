import type { ContentGuide, ContentPage, ContentReview } from './types'

/**
 * Auto-load content files.
 *
 * Drop a `.ts` file in `reviews/`, `guides/`, or `pages/` and it is picked up.
 * Files whose names start with `_` are templates and stay unpublished.
 */

function published<T>(modules: Record<string, { default: T }>): T[] {
  return Object.entries(modules)
    .filter(([path]) => !path.split('/').pop()?.startsWith('_'))
    .map(([, mod]) => mod.default)
}

const reviewModules = import.meta.glob<{ default: ContentReview }>('./reviews/*.ts', {
  eager: true,
})
const guideModules = import.meta.glob<{ default: ContentGuide }>('./guides/*.ts', {
  eager: true,
})
const pageModules = import.meta.glob<{ default: ContentPage }>('./pages/*.ts', {
  eager: true,
})

export const CONTENT_REVIEWS = published(reviewModules)
export const CONTENT_GUIDES = published(guideModules)
export const CONTENT_PAGES = published(pageModules)

export const CONTENT_GUIDES_BY_SLUG = Object.fromEntries(
  CONTENT_GUIDES.map((guide) => [guide.slug, guide]),
) as Record<string, ContentGuide>

export const CONTENT_PAGES_BY_SLUG = Object.fromEntries(
  CONTENT_PAGES.map((page) => [page.slug, page]),
) as Record<string, ContentPage>
