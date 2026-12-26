import type { ContentGuide } from '../types'

/**
 * Guide template. Copy this file, rename it to the slug, and fill the fields.
 * Files that start with `_` are not published.
 *
 * After saving, `/post/your-slug` exists and the guides index lists it.
 */
const guide: ContentGuide = {
  slug: 'your-slug',
  title: 'Guide title',
  summary: 'One or two sentences on what the reader will understand.',
  dateISO: '2026-12-26',
  category: 'foundations',
  seoTitle: 'Guide title',
  seoDescription: 'A 150-character search snippet.',
  offerId: '',
  relatedReviewSlug: '',
  sections: [
    {
      heading: 'The short answer',
      body: 'Say the useful thing first.',
    },
    {
      heading: 'How it works',
      body: 'Explain the idea in plain language.',
    },
  ],
}

export default guide
