/**
 * Editorial reviews.
 *
 * These are *our* assessments, written and dated, not scraped from anywhere.
 * Every field is optional except the ones needed to render honestly: if we have
 * not measured something, it stays absent rather than being invented.
 *
 * Fields that matter for trust:
 *   - `reviewedOn`   when we last actually used the provider
 *   - `testedHours`  how long, so "we tested it" means something
 *   - `pros`/`cons`  cons are mandatory in spirit — a review with no downsides
 *                    reads as an advertisement
 *   - `method`       how we arrived at the score
 */

import { CONTENT_REVIEWS } from '../content/load'
import type { ContentReview, GuideSection } from '../content/types'
import {
  REVIEW_CATEGORIES,
  type ReviewCategory,
  type ReviewCategoryId,
} from './reviewCategories'

export type Rating = 1 | 2 | 3 | 4 | 5

export type Review = {
  /** URL slug for the standalone review page, e.g. `/review/vast-ai`. */
  slug: string
  /** Which category hub this review belongs to. */
  category: ReviewCategoryId
  /** Provider slug from `providers.ts`. Empty for non-provider categories. */
  providerSlug: string
  /** Display name of the thing being reviewed. */
  subject: string
  /** Overall score out of 5, in half steps. */
  /**
   * The page's `<h1>`, when it should differ from `subject`.
   *
   * `subject` is the product name and appears in breadcrumbs, cards, "Visit X",
   * and the `itemReviewed` schema, so it has to stay short. A review headline
   * wants the search phrase in it, and putting that in `subject` would put it in
   * every breadcrumb too.
   */
  headline?: string
  score: number
  /** ISO date we last used the provider for real work. */
  reviewedOn: string
  sameDayOrder?: number
  /** Hours actually spent on the platform, or `null` if we have not tested. */
  testedHours: number | null
  /** Who wrote it. A real byline is a trust signal; "Admin" is not. */
  author: string
  /** One-sentence summary shown under the score. */
  summary: string
  /** Short personality line for cards, e.g. "The steady studio". */
  nickname: string
  pros: string[]
  cons: string[]
  /** What we actually did on the platform, so the reader can judge the depth. */
  method: string
  /**
   * Use cases this provider suits. Reviews are already unique per provider, so
   * the useful axis for browsing is *what you are trying to do*, not the vendor.
   */
  useCases: ReviewUseCaseId[]
  /** Sub-scores, each out of 5. */
  scores: {
    price: Rating
    reliability: Rating
    docs: Rating
    support: Rating
  }
  scoreLabels?: Partial<Record<'price' | 'reliability' | 'docs' | 'support', string>>
  offerId?: string
  seoTitle?: string
  seoDescription?: string
  seoImage?: string
  /** Focus and related search terms; see `SeoFields.seoKeywords`. */
  seoKeywords?: string[]
  specs?: { label: string; value: string }[]
  relatedGuideSlugs?: string[]
  /** Long-form body; see `ContentReview.sections`. */
  sections?: GuideSection[]
}

export type ReviewUseCaseId = 'cheapest' | 'training' | 'inference' | 'beginners'

export type ReviewUseCase = {
  id: ReviewUseCaseId
  label: string
  blurb: string
}

export const REVIEW_USE_CASES: ReviewUseCase[] = [
  {
    id: 'cheapest',
    label: 'Cheapest per hour',
    blurb: 'For batch jobs and experiments where cost dominates.',
  },
  {
    id: 'training',
    label: 'Multi-GPU training',
    blurb: 'For long runs that need several GPUs on one node.',
  },
  {
    id: 'inference',
    label: 'Serving a model',
    blurb: 'For endpoints that need to scale down when idle.',
  },
  {
    id: 'beginners',
    label: 'First time on a GPU cloud',
    blurb: 'For predictable pricing and preinstalled tooling.',
  },
]

export const REVIEW_USE_CASES_BY_ID = Object.fromEntries(
  REVIEW_USE_CASES.map((c) => [c.id, c]),
) as Record<ReviewUseCaseId, ReviewUseCase>

/*
 * Every review is authored content, in `src/content/reviews/`. The three GPU
 * cloud providers that used to be hard-coded here were removed: their review
 * pages, listing tiles, and home-page cards are gone, and the price comparison
 * data they were built from still lives in `providers.ts`, which is what the
 * `/best/*` and `/vs/*` pages read.
 */
function fromContent(review: ContentReview): Review {
  return {
    ...review,
    providerSlug: review.providerSlug ?? '',
    testedHours: review.testedHours ?? null,
    useCases: review.useCases ?? [],
  }
}

export const REVIEWS: Review[] = CONTENT_REVIEWS.map(fromContent).sort(
  (a, b) =>
    b.reviewedOn.localeCompare(a.reviewedOn) || (b.sameDayOrder ?? 0) - (a.sameDayOrder ?? 0),
)

export const REVIEWS_BY_PROVIDER = Object.fromEntries(
  REVIEWS.filter((r) => r.providerSlug).map((r) => [r.providerSlug, r]),
) as Record<string, Review>

export const REVIEWS_BY_SLUG = Object.fromEntries(
  REVIEWS.map((r) => [r.slug, r]),
) as Record<string, Review>

/** Reviews in a category, best score first. */
export function reviewsInCategory(id: ReviewCategoryId): Review[] {
  return reviewsByScore().filter((r) => r.category === id)
}

/** Average of the four sub-scores, used when a headline score is needed. */
export function averageSubScore(review: Review): number {
  const { price, reliability, docs, support } = review.scores
  return (price + reliability + docs + support) / 4
}

/** Reviews sorted by score, highest first. */
export function reviewsByScore(): Review[] {
  return [...REVIEWS].sort((a, b) => b.score - a.score)
}

/** Reviews that suit a given use case, best score first. */
export function reviewsForUseCase(id: ReviewUseCaseId): Review[] {
  return reviewsByScore().filter((r) => r.useCases.includes(id))
}

/** Use cases that have at least one review, in declared order. */
export function activeUseCases(): ReviewUseCase[] {
  return REVIEW_USE_CASES.filter((c) => reviewsForUseCase(c.id).length > 0)
}

/** Categories that have at least one review. Adding a review is enough to go live. */
export function populatedCategories(): ReviewCategory[] {
  return REVIEW_CATEGORIES.filter((c) => reviewsInCategory(c.id).length > 0)
}

/** Newest review date, used wherever the site says when the desk was last updated. */
export function lastReviewed(): string {
  return REVIEWS.map((review) => review.reviewedOn).sort().at(-1) ?? ''
}
