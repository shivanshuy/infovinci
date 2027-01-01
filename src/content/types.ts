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
  /** Short product name, used in breadcrumbs, cards, and structured data. */
  subject: string
  /**
   * The page's `<h1>`, when it should differ from `subject`.
   *
   * `subject` is the product name and appears in breadcrumbs, cards, "Visit X",
   * and the `itemReviewed` schema, so it has to stay short. A review headline
   * wants the search phrase in it — "EMEET C960 Ultra Review: …" — and putting
   * that in `subject` would put it in every breadcrumb too.
   */
  headline?: string
  score: number
  reviewedOn: string
  /** Breaks ties between reviews dated the same day; higher is newer. */
  sameDayOrder?: number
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
  /**
   * Long-form body, when the review needs more than a verdict and a spec list.
   *
   * Reuses `GuideSection`, so a review gets the same paragraphs, lists, tables,
   * notes, and photos a guide does. Optional: the GPU-cloud reviews predate it
   * and render exactly as before.
   */
  sections?: GuideSection[]
}

export type GuideSection = {
  heading: string
  body: string
  /**
   * Structured content rendered under the heading, when a paragraph is not
   * enough — a table of tools, a numbered procedure, a checklist.
   *
   * Optional and additive: a section that omits `blocks` renders exactly the
   * paragraph it always did, so the 28 guides already published keep their
   * markup. When `blocks` is present it replaces `body` as the visible content,
   * and `body` is then used only as the plain-text summary that feeds the
   * reading-time estimate and the prerendered fallback.
   */
  blocks?: GuideBlock[]
}

/**
 * One unit of structured guide content.
 *
 * Deliberately a small closed set rather than free-form HTML: every kind here
 * maps to a semantic element the stylesheet already knows how to lay out, and a
 * content file cannot smuggle in markup that bypasses the site's typography.
 */
export type GuideBlock =  /** A paragraph. `text` may contain inline `<strong>`/`<code>` via `html`. */
  | { kind: 'p'; text: GuideText }
  /** A bullet or numbered list. */
  | { kind: 'list'; ordered?: boolean; items: GuideText[] }
  /** A table with a header row. `rows` cells align with `head`. */
  | { kind: 'table'; head: string[]; rows: GuideCell[][] }
  /** A sub-heading inside the section. */
  | { kind: 'h3'; text: string }
  /** A boxed aside. `warn` tints it for a caution rather than a tip. */
  | { kind: 'note'; title: string; text: string; warn?: boolean }
  /**
   * An illustration.
   *
   * `name` selects a drawing from the guide's figure registry rather than
   * passing a component through the data file: a content file is plain data and
   * must stay loadable without React, and a registry keeps every drawing in one
   * place where the shared palette and stroke weight live.
   */
  | { kind: 'figure'; name: string; caption?: string }
  /**
   * A photograph, from `public/`.
   *
   * Separate from `figure` because that one names a drawing in a registry; a
   * photograph is a file. `alt` is required rather than optional: a review photo
   * carries information a screen reader cannot get any other way, and an empty
   * alt on a product shot is a hole in the page.
   *
   * `narrow` is for portrait shots. Forcing every photo to a landscape crop
   * would cut the top and bottom off a close-up — which is where the detail
   * being shown actually lives — so a portrait photo is capped in width and
   * centred instead, keeping its own proportions.
   *
   * `screenshot` is for a capture of a user interface. It keeps its own
   * proportions and is never scaled above its native width: a 3:2 crop would
   * slice the edges off a UI, and upscaling a 794px-wide capture to fill a
   * 1134px column turns crisp text into mush. The two rules that make a
   * photograph look composed are exactly the two that ruin a screenshot.
   */
  | {
      kind: 'photo'
      src: string
      alt: string
      caption?: string
      narrow?: boolean
      screenshot?: boolean
      /**
       * Native pixel size. Reserves the photo's exact proportions, so an
       * upright or near-square shot is shown whole without letterboxing.
       */
      size?: [width: number, height: number]
    }

/**
 * A table cell: either plain text, or text that links somewhere.
 *
 * The linked form exists because a table of tools whose names are not clickable
 * makes the reader copy a URL out of the page. `href` is absolute — these point
 * at other people's sites, so `LocaleLink` and its locale prefix do not apply.
 */
export type GuideCell = string | { text: string; href: string }

/** Paragraph or list text: a plain string, or a run of text and links. */
export type GuideText = string | GuideCell[]

export function guideTextPlain(text: GuideText): string {
  return typeof text === 'string' ? text : text.map(cellText).join('')
}

/** The visible text of a cell, whether or not it links. */
export function cellText(cell: GuideCell): string {
  return typeof cell === 'string' ? cell : cell.text
}

export type ContentGuide = SeoFields & {
  slug: string
  title: string
  summary: string
  dateISO: string
  category: GuideCategoryId
  sections: GuideSection[]
  /** Q&A pairs emitted as a `FAQPage` schema alongside the article schema. */
  faq?: { q: string; a: string }[]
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
