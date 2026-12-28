import type { ContentPage } from '../types'

/**
 * Contact page.
 *
 * Required for affiliate-program approval: networks check that a real person
 * can be reached. It therefore states one genuine address rather than a form
 * that posts nowhere — a contact form with no backend is a worse answer than an
 * email link, because it silently swallows the message.
 */
const page: ContentPage = {
  slug: 'contact',
  title: 'Contact',
  description:
    'Questions, corrections, review requests, or a partnership enquiry — write to Infovinci and you will get a reply.',
  updated: '2026-12-28',
  seoTitle: 'Contact Infovinci',
  seoDescription:
    'Get in touch with Infovinci about a review, a correction, a guide, or a partnership. One address, read by the person who writes the site.',
  seoKeywords: ['contact infovinci', 'infovinci email'],
  sections: [
    {
      heading: 'The address',
      body: 'Write to shiv.orian@gmail.com. It is the only inbox, it is read by the person who writes the site, and it is the right address for everything below.',
    },
    {
      heading: 'What to write about',
      body: 'Corrections are the most useful thing you can send. If a price is stale, a spec is wrong, or a review reached the wrong verdict, say which sentence and what it should say. Questions about a guide, a request to cover a product, and press or partnership enquiries all go to the same place.',
    },
    {
      heading: 'What to expect',
      body: 'Replies usually take a few days. Every note is read. If you are writing about a review of your own product, say so — it does not change the verdict, but it is useful context, and a manufacturer’s answer often improves the article.',
    },
    {
      heading: 'Corrections and updates',
      body: 'Reviews and guides carry the date they were last checked. When a correction changes a verdict, the date moves and the change is described in the article rather than edited away quietly.',
    },
  ],
}

export default page
