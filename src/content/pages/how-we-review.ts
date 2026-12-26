import type { ContentPage } from '../types'

const page: ContentPage = {
  slug: 'how-we-review',
  title: 'How we review',
  description:
    'Every Infovinci review uses the same template: a score, the catch, the method, and a date.',
  updated: '2026-12-26',
  seoTitle: 'How Infovinci reviews products',
  seoDescription:
    'How Infovinci scores a product, writes the catch, and dates every review.',
  sections: [
    {
      heading: 'The verdict comes first',
      body: 'Each review opens with a score and one sentence on who the product is for. The rest of the page is the evidence.',
    },
    {
      heading: 'The catch sits next to the praise',
      body: 'A review with no downside reads as an advertisement. Pros and cons are both required.',
    },
    {
      heading: 'The method is public',
      body: 'The method note says what was actually done with the product, so a reader can judge how deep the review goes.',
    },
  ],
}

export default page
