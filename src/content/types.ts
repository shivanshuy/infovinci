import type { ReviewCategoryId } from '../data/reviewCategories'
import type { GuideCategoryId } from '../data/guideCategories'
import type { Rating, ReviewUseCaseId } from '../data/reviews'

/**
 * Shared SEO fields.
 *
 * Leave a field blank and the page falls back to the title and summary.
 * Fill `seoTitle` / `seoDescription` when the search snippet should differ
 * from the on-page heading.
 */
export type SeoFields = {
  seoTitle?: string
  seoDescription?: string
  seoImage?: string
  /**
   * Focus and related terms for this page.
   *
   * Google ignores `<meta name="keywords">` for ranking, so these are not a
   * ranking lever. They are emitted anyway because several other places still
   * read them — internal search, some SEO audit tools, and site search on
   * smaller engines — and having the intended terms recorded beside the content
   * keeps them from drifting out of sync with the copy.
   */
  seoKeywords?: string[]
}

/** One merchant or affiliate destination. Add the offer once, reuse it everywhere. */
export type Offer = {
  id: string
  name: string
  /** Plain product or pricing URL. Always safe to publish. */
  merchantUrl: string
  /** Affiliate URL. Leave empty until the program is joined. */
  affiliateUrl: string
  /** Button label. Defaults to "Visit {name}". */
  cta?: string
}

export type ContentReview = SeoFields & {
  slug: string
  category: ReviewCategoryId
  subject: string
  score: number
  reviewedOn: string
  author: string
  summary: string
  nickname: string
  pros: string[]
  cons: string[]
  method: string
  scores: {
    price: Rating
    reliability: Rating
    docs: Rating
    support: Rating
  }
  /** Optional labels when the four score rows are not Price / Reliability / Docs / Support. */
  scoreLabels?: Partial<Record<'price' | 'reliability' | 'docs' | 'support', string>>
  offerId?: string
  providerSlug?: string
  testedHours?: number | null
  useCases?: ReviewUseCaseId[]
  specs?: { label: string; value: string }[]
  relatedGuideSlugs?: string[]
}

export type GuideSection = {
  heading: string
  body: string
}

export type ContentGuide = SeoFields & {
  slug: string
  title: string
  summary: string
  dateISO: string
  category: GuideCategoryId
  sections: GuideSection[]
  offerId?: string
  relatedReviewSlug?: string
}

export type ContentPage = SeoFields & {
  slug: string
  title: string
  description: string
  updated: string
  sections: GuideSection[]
  offerId?: string
}
