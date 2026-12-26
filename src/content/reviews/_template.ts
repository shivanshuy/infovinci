import type { ContentReview } from '../types'

/**
 * Review template. Copy this file, rename it to the slug, and fill the fields.
 * Files that start with `_` are not published.
 *
 * After saving:
 *   - `/review/your-slug` exists
 *   - the category goes live as soon as it has one review
 *   - the sitemap picks it up on the next build
 */
const review: ContentReview = {
  slug: 'your-slug',
  category: 'keyboards',
  subject: 'Product name',
  score: 4,
  reviewedOn: '2026-12-26',
  author: 'Infovinci editorial',
  summary: 'One sentence: who it is for, and the catch.',
  nickname: 'A short card line',
  seoTitle: 'Product name review',
  seoDescription: 'A 150-character search snippet.',
  offerId: '',
  pros: ['What works'],
  cons: ['What does not'],
  method: 'What you actually did with the product.',
  scores: { price: 4, reliability: 4, docs: 4, support: 4 },
  scoreLabels: {
    price: 'Value',
    reliability: 'Build',
    docs: 'Features',
    support: 'Comfort',
  },
  specs: [{ label: 'Best for', value: 'Long typing sessions' }],
  relatedGuideSlugs: [],
}

export default review
