/**
 * Review categories.
 *
 * This is the top level of the reviews section. Each category is a hub
 * (`/reviews/:id`) holding many reviews, which is what lets the site grow from
 * three GPU cloud providers to browsers, keyboards, or anything else without
 * the layout changing.
 *
 * `live: false` categories are listed as "coming soon" rather than hidden, so
 * the site shows its direction without shipping empty pages that look broken.
 */

export type ReviewCategoryId =
  | 'gpu-cloud'
  | 'ai-models'
  | 'webcams'
  | 'earbuds'
  | 'browsers'
  | 'keyboards'
  | 'mice'
  | 'monitors'

export type ReviewCategory = {
  id: ReviewCategoryId
  label: string
  /** One line: what belongs here. */
  blurb: string
  /** What a single item in this category is called — "provider", "browser". */
  unit: string
  /** Short mono label used on cards and in breadcrumbs. */
  kicker: string
  /** False until at least one review exists. */
  live: boolean
}

export const REVIEW_CATEGORIES: ReviewCategory[] = [
  {
    id: 'gpu-cloud',
    label: 'GPU cloud',
    blurb: 'Cloud GPU services: pricing, reliability, and what each one is actually for.',
    unit: 'provider',
    kicker: 'Infrastructure',
    live: true,
  },
  {
    id: 'ai-models',
    label: 'AI coding models',
    blurb: 'Coding models compared on how they behave in an editor: quality, reasoning effort, and what a session actually costs.',
    unit: 'model',
    kicker: 'Software',
    live: false,
  },
  {
    id: 'webcams',
    label: 'Webcams',
    blurb: 'Resolution, sensors, and the details that decide whether a camera is pleasant to live with.',
    unit: 'webcam',
    kicker: 'Hardware',
    live: false,
  },
  {
    id: 'earbuds',
    label: 'Earbuds',
    blurb: 'Fit, sound, and battery life — what matters when earbuds go everywhere with you.',
    unit: 'pair of earbuds',
    kicker: 'Hardware',
    live: false,
  },
  {
    id: 'browsers',
    label: 'Browsers',
    blurb: 'Privacy, performance, and extension support across the major browsers.',
    unit: 'browser',
    kicker: 'Software',
    live: false,
  },
  {
    id: 'keyboards',
    label: 'Keyboards',
    blurb: 'Mechanical and low-profile boards, switches, and layouts for long sessions.',
    unit: 'keyboard',
    kicker: 'Hardware',
    live: false,
  },
  {
    id: 'mice',
    label: 'Mice',
    blurb: 'Sensors, shapes, and weight — what matters for precision versus comfort.',
    unit: 'mouse',
    kicker: 'Hardware',
    live: false,
  },
  {
    id: 'monitors',
    label: 'Monitors',
    blurb: 'Panel types, refresh rates, and colour accuracy measured rather than claimed.',
    unit: 'monitor',
    kicker: 'Hardware',
    live: false,
  },
]

export const REVIEW_CATEGORIES_BY_ID = Object.fromEntries(
  REVIEW_CATEGORIES.map((c) => [c.id, c]),
) as Record<ReviewCategoryId, ReviewCategory>

/** Categories that have at least one review. */
export function liveCategories(): ReviewCategory[] {
  return REVIEW_CATEGORIES.filter((c) => c.live)
}

/** Categories announced but not yet populated. */
export function upcomingCategories(): ReviewCategory[] {
  return REVIEW_CATEGORIES.filter((c) => !c.live)
}

export function isReviewCategoryId(value: string | null | undefined): value is ReviewCategoryId {
  return !!value && REVIEW_CATEGORIES.some((c) => c.id === value)
}
