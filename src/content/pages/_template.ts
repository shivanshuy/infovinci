import type { ContentPage } from '../types'

/**
 * Page template. Copy this file, rename it to the slug, and fill the fields.
 * Files that start with `_` are not published.
 *
 * After saving, `/p/your-slug` exists.
 */
const page: ContentPage = {
  slug: 'your-slug',
  title: 'Page title',
  description: 'One sentence for the page and the search snippet.',
  updated: '2026-12-26',
  seoTitle: 'Page title',
  seoDescription: 'A 150-character search snippet.',
  offerId: '',
  sections: [
    {
      heading: 'The point',
      body: 'Write the page in short sections.',
    },
  ],
}

export default page
