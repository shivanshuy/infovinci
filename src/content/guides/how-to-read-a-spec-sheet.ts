import type { ContentGuide } from '../types'

const guide: ContentGuide = {
  slug: 'how-to-read-a-spec-sheet',
  title: 'How to read a spec sheet',
  summary:
    'A spec sheet is a list of claims. This guide shows which lines matter, which ones are marketing, and how to use them next to a review.',
  dateISO: '2026-12-26',
  category: 'foundations',
  seoTitle: 'How to read a spec sheet before you buy',
  seoDescription:
    'Learn which spec-sheet lines matter, which ones are marketing, and how to read them next to a product review.',
  sections: [
    {
      heading: 'Start with the job, not the biggest number',
      body: 'Write down what you need the product to do. A higher refresh rate, a louder switch, or a faster chip only matters if that job needs it. The spec sheet is useful after that sentence exists.',
    },
    {
      heading: 'Separate measured lines from claimed lines',
      body: 'Weight, dimensions, battery capacity, and port list are usually facts. “Pro-grade”, “studio quality”, and “all-day battery” are claims. A review is where the claims get checked.',
    },
    {
      heading: 'Look for the missing line',
      body: 'The catch is often what the sheet leaves out: software support, replacement parts, heat, noise, or a feature that only works with a paid plan. If a line you care about is absent, treat that as information.',
    },
    {
      heading: 'Read the review next to the sheet',
      body: 'Use the spec sheet to know what the product says it is. Use the review to know whether that holds up, and who should skip it.',
    },
  ],
}

export default guide
