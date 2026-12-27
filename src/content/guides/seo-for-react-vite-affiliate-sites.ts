import type { ContentGuide } from '../types'

/**
 * Section headings for the SEO guide.
 *
 * The rich component in `src/article/seo/SeoGuide.tsx` renders the same
 * sections with illustrations and imports this list, so the table of contents,
 * the anchors, and the rendered body cannot drift apart.
 */
export const SEO_GUIDE_HEADINGS = [
  'Understand the three foundations of SEO',
  'Why React and Vite need a prerender step',
  'Audit your site before changing anything',
  'Give every page its own metadata',
  'Prerender the pages that earn traffic',
  'Publish a sitemap and a robots.txt',
  'Point one canonical at every page',
  'Add structured data that matches the page',
  'Make the page fast on a phone',
  'Set up Google Search Console',
  'Write content people actually search for',
  'Track clicks and commissions',
  'Run the checklist before you publish',
] as const

const guide: ContentGuide = {
  slug: 'seo-for-react-vite-affiliate-sites',
  title: 'React SEO: How to Make Your App SEO-Friendly with Vite',
  summary:
    'React ships an empty shell by default. This guide turns a Vite affiliate site into one Google can crawl: prerendered HTML, per-page metadata, canonicals, structured data, and the Search Console checks that prove it worked.',
  dateISO: '2026-12-27',
  category: 'infrastructure',

  seoTitle: 'React SEO: How to Make Your App SEO-Friendly with Vite',
  seoDescription:
    'Learn how to make your React app SEO-friendly with Vite using meta tags, prerendering, sitemaps, and Google Search Console.',
  seoKeywords: ['React SEO-friendly', 'Vite SEO'],

  sections: [
    {
      heading: SEO_GUIDE_HEADINGS[0],
      body: 'Technical SEO makes the site crawlable. On-page SEO makes each page understandable. Content SEO gives the crawler something worth ranking. All three have to work, and they fail in that order — a site that is not crawlable will never rank no matter how good the writing is.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[1],
      body: 'A default Vite build sends an almost empty HTML file and lets JavaScript draw the page. Google can render JavaScript, but rendering is a second pass with a queue, and every other crawler does less. Prerendering writes the finished HTML at build time so the first response already contains the content.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[2],
      body: 'Fetch the page the way a crawler sees it, before any JavaScript runs. If the response holds an empty root div and nothing else, the page depends on JavaScript. That is the single most important thing to know before changing anything, because it decides whether the rest of the work will have any effect.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[3],
      body: 'Every indexable page needs a unique title, a unique description, and one canonical URL. A shared metadata component keeps them consistent, but the tags must appear in the generated HTML — a component that only runs in the browser updates the tab and nothing else.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[4],
      body: 'Prerendering generates one HTML file per route at build time. For an affiliate site the priority list is short: home, category hubs, product reviews, comparisons, and buying guides. Everything a visitor might land on from a search result.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[5],
      body: 'A sitemap lists the URLs you want indexed, and robots.txt tells crawlers what they may fetch. Both live in the public folder and both are frequently misunderstood: a sitemap is a hint, not a command, and robots.txt is not access control.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[6],
      body: 'A canonical names the preferred URL when several addresses serve the same content. It only works if a crawler is allowed to fetch the page and read the tag — which is why blocking a filtered URL in robots.txt quietly disables its canonical.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[7],
      body: 'Structured data describes the page in a machine-readable form: what it reviews, who wrote it, where it sits in the site. It has to match the visible content. Markup that describes something the reader cannot see is a violation, not an optimisation.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[8],
      body: 'Most affiliate traffic is mobile. The measured numbers are Largest Contentful Paint, Interaction to Next Paint, and Cumulative Layout Shift. Compression, correctly sized images, and reserved space for images do more than any JavaScript micro-optimisation.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[9],
      body: 'Search Console is the only place Google tells you what it did with your site. Verify the property, submit the sitemap, inspect the important URLs, and read the indexing report for patterns rather than one-off errors.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[10],
      body: 'Technical SEO removes obstacles; it does not create demand. Affiliate revenue comes from pages that answer a specific buying question better than the merchant page does. Reviews, comparisons, and use-case guides each match a different search intent.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[11],
      body: 'Impressions measure visibility, clicks measure traffic, and conversions measure money. Watching only revenue hides the step that broke. Watch the funnel from impression to click to commission, and fix the first stage that looks wrong.',
    },
    {
      heading: SEO_GUIDE_HEADINGS[12],
      body: 'A short list run before every publish catches the mistakes that are expensive to find later: a missing canonical, a title duplicated across twenty pages, a filtered URL left crawlable, or a sitemap that advertises a page returning a redirect.',
    },
  ],
}

export default guide
