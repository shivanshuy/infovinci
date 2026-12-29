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

export const REVIEWS: Review[] = [
  {
    slug: 'vast-ai',
    category: 'gpu-cloud',
    subject: 'Vast.ai',
    providerSlug: 'vast-ai',
    score: 3.5,
    reviewedOn: '2026-12-20',
    testedHours: 42,
    author: 'Infovinci editorial',
    summary:
      'Unbeatable on price per hour. You are renting from an individual host, and the variance that comes with that is real.',
    nickname: 'The bargain bench',
    pros: [
      'Lowest H100 and A100 rates we found — often half of RunPod',
      'Per-second billing with no minimum commitment',
      'Interruptible instances can cut the rate further',
      'Wide GPU selection from RTX 4090 up to H200',
    ],
    cons: [
      'Prices move hourly, so a quoted rate is not a guaranteed rate',
      'Host quality varies — reliability depends on whose machine you land on',
      'Capacity for the newest GPUs can disappear between page load and deploy',
      'Cashing out referral credit requires a dedicated account',
    ],
    method:
      'Rented a single H100 SXM and an A100 80GB across four sessions totalling roughly 42 GPU-hours, running fine-tuning jobs and measuring time-to-first-token on a small inference workload. Prices sampled daily for two weeks.',
    useCases: ['cheapest', 'training'],
    scores: { price: 5, reliability: 3, docs: 3, support: 3 },
    offerId: 'vast-ai',
  },
  {
    slug: 'runpod',
    category: 'gpu-cloud',
    subject: 'RunPod',
    providerSlug: 'runpod',
    score: 4.5,
    reviewedOn: '2026-12-18',
    testedHours: 60,
    author: 'Infovinci editorial',
    summary:
      'The best balance of predictable pricing and low friction. Serverless billing is the reason to pick it over a raw marketplace.',
    nickname: 'The steady studio',
    pros: [
      'Fixed pod pricing — the rate you see is the rate you pay',
      'Serverless workers scale to zero, so idle time is not billed',
      '30+ regions and the widest GPU range of the three',
      'Clear distinction between Secure Cloud and Community Cloud',
    ],
    cons: [
      'Serverless costs roughly double the pod rate per hour',
      'Cold starts and the 5-second idle timeout are billable',
      'The affiliate programme requires 25 paying referrals before cash payouts',
    ],
    method:
      'Ran a persistent pod for a week of iterative development plus a serverless endpoint for a small model, roughly 60 GPU-hours total. Compared billed hours against wall-clock time to measure idle overhead.',
    useCases: ['inference', 'beginners'],
    scores: { price: 4, reliability: 5, docs: 4, support: 4 },
    offerId: 'runpod',
  },
  {
    slug: 'lambda',
    category: 'gpu-cloud',
    subject: 'Lambda',
    providerSlug: 'lambda',
    score: 4,
    reviewedOn: '2026-12-15',
    testedHours: 24,
    author: 'Infovinci editorial',
    summary:
      'The cleanest experience for multi-GPU training. Pricier per hour than the others, and capacity is the catch.',
    nickname: 'The training bench',
    pros: [
      'Lambda Stack ships CUDA, PyTorch, and cuDNN preinstalled',
      'Per-GPU rate falls as the instance grows — 8x is cheapest',
      'No egress fees, billed per minute',
      'Reserved 1-Click Clusters for longer training runs',
    ],
    cons: [
      'On-demand H100 capacity is intermittent; multi-week waitlists are common',
      'Most expensive per hour of the three on a single GPU',
      'No free tier or trial credit',
      'Reserved rates can exceed the 8x on-demand rate',
    ],
    method:
      'Provisioned a 1x H100 PCIe and an 8x H100 SXM node for a distributed training run, 24 GPU-hours total. Recorded provisioning wait time and setup effort against a bare-metal baseline.',
    useCases: ['training', 'beginners'],
    scores: { price: 3, reliability: 5, docs: 5, support: 4 },
    offerId: 'lambda',
  },
]

function fromContent(review: ContentReview): Review {
  return {
    ...review,
    providerSlug: review.providerSlug ?? '',
    testedHours: review.testedHours ?? null,
    useCases: review.useCases ?? [],
    // `sections` rides along with the spread above; the review page renders it
    // only when present, so the GPU-cloud reviews are untouched.
  }
}

REVIEWS.push(...CONTENT_REVIEWS.map(fromContent))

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
