import {
  cellText,
  guideTextPlain,
  type ContentGuide,
  type GuideBlock,
  type GuideSection,
} from '../types'

/**
 * A beginner's 10-minute start to affiliate marketing.
 *
 * The promise is deliberately narrow: ten minutes is enough to begin setting
 * up an account and prepare a first recommendation. Approval, traffic and
 * payouts take longer, and the guide says so throughout.
 */

function plain(block: GuideBlock): string {
  switch (block.kind) {
    case 'p':
      return guideTextPlain(block.text)
    case 'h3':
      return block.text
    case 'list':
      return block.items.map(guideTextPlain).join(' ')
    case 'table':
      return block.rows.map((row) => row.map(cellText).join(' ')).join(' ')
    case 'note':
      return `${block.title}. ${block.text}`
    default:
      return ''
  }
}

/** Builds a section whose `body` carries the full text for reading time. */
function section(heading: string, blocks: GuideBlock[]): GuideSection {
  return { heading, body: blocks.map(plain).filter(Boolean).join(' '), blocks }
}

const link = (text: string, href: string) => ({ text, href })

const CUELINKS_SIGNUP = 'https://www.cuelinks.com/signup'
const CUELINKS_PUBLISHERS = 'https://www.cuelinks.com/publishers'
const EARNKARO = 'https://earnkaro.com/'
const IMPACT = 'https://impact.com/partners/affiliate-partners/'
const ADMITAD = 'https://www.admitad.com/en-in/'
const HOSTINGER =
  'https://www.hostinger.com/support/1583642-how-to-join-the-hostinger-affiliate-program/'
const SEARCH_CONSOLE = 'https://support.google.com/webmasters/answer/9128668'

const guide: ContentGuide = {
  slug: 'start-affiliate-marketing-in-10-minutes',
  title: 'Start Affiliate Marketing in 10 Minutes',
  summary:
    'A zero-budget, beginner-friendly guide for new websites: set up a free affiliate account and prepare your first monetized recommendation in 10 minutes.',
  dateISO: '2026-12-29',
  category: 'publishing',

  seoTitle: 'How to Start Affiliate Marketing in 10 Minutes',
  seoDescription:
    'Learn how to start affiliate marketing with Cuelinks, create affiliate links, and attract free traffic using a practical 10-minute checklist.',
  seoKeywords: [
    'start affiliate marketing',
    'affiliate marketing for beginners',
    'Cuelinks signup',
    'free affiliate marketing',
  ],

  relatedReviewSlug: 'emeet-c960-ultra',

  sections: [
    section('Quick start: your first 10 minutes', [
      {
        kind: 'note',
        title: 'The honest promise',
        text: 'In 10 minutes, you can begin setting up a free affiliate account and prepare your first monetized recommendation. Approval, visitors, sales and payouts can take longer. No earnings are guaranteed.',
      },
      {
        kind: 'figure',
        name: 'ten-minute-plan',
        caption: 'Five steps, two minutes each. Approval from a network or campaign can take longer than this.',
      },
      {
        kind: 'table',
        head: ['Time', 'Action', 'Done when'],
        rows: [
          [
            '0–2 min',
            'Check that your site has About, Contact, Privacy Policy and affiliate disclosure pages.',
            'Public links work.',
          ],
          [
            '2–4 min',
            link('Sign up for Cuelinks as a publisher at cuelinks.com/signup.', CUELINKS_SIGNUP),
            'Account submitted or created.',
          ],
          [
            '4–6 min',
            'Add your site and review available campaigns and permitted promotion channels.',
            'One relevant offer identified.',
          ],
          [
            '6–8 min',
            'If eligible/approved, create a tracked link for a product you genuinely know.',
            'Tracking URL copied.',
          ],
          [
            '8–10 min',
            'Place the link in an existing review with a clear disclosure; share the review appropriately.',
            'Article updated and shared.',
          ],
        ],
      },
      {
        kind: 'note',
        title: 'If a campaign needs approval',
        text: 'Use these minutes to prepare the article and apply. Do not publish an unapproved tracking link as though it is active.',
        warn: true,
      },
    ]),

    section('Step 1 (0–2 min): Check website readiness', [
      {
        kind: 'p',
        text: 'Before signing up, open your homepage and footer in a private browser window. Confirm About, Contact, Privacy Policy and Affiliate Disclosure links load and contain real information. If they are missing, create them before submitting applications; this may take longer than two minutes.',
      },
      { kind: 'h3', text: 'Website readiness reference: what each page needs' },
      {
        kind: 'list',
        items: [
          'About: State who publishes the site, the editorial niche and how recommendations are evaluated.',
          'Contact: Offer a working email or contact form.',
          'Privacy policy: Accurately describe analytics, cookies, tracking and third-party links actually used.',
          'Affiliate disclosure: Explain clearly that qualifying purchases may generate commissions.',
          'Original content: Publish genuine, helpful reviews with evidence, limitations and dates.',
          'Technical basics: Test article URLs on mobile, ensure pages are publicly accessible and submit your sitemap to Google Search Console.',
        ],
      },
      {
        kind: 'note',
        title: 'Copy-ready affiliate disclosure',
        text: 'Disclosure: This article may contain affiliate links. If you buy through these links, we may earn a commission at no extra cost to you. Our opinions are based on our own research or experience, and affiliate relationships do not determine our recommendations.',
      },
      {
        kind: 'p',
        text: 'Place a short disclosure near the first affiliate link, not only on a separate policy page. Adjust the wording so it truthfully describes your process.',
      },
    ]),

    section('Step 2 (2–4 min): Sign up with Cuelinks', [
      {
        kind: 'list',
        ordered: true,
        items: [
          ['Visit ', link('cuelinks.com/signup', CUELINKS_SIGNUP), ' and choose Google or email registration.'],
          'Complete the required publisher details accurately.',
          'Verify your account if prompted; keep your site URL ready.',
        ],
      },
      {
        kind: 'note',
        title: 'Checkpoint',
        text: 'Your publisher registration is submitted or the account is created. Approval is not guaranteed in two minutes.',
      },
      { kind: 'h3', text: 'Other free networks to consider later' },
      {
        kind: 'table',
        head: ['Platform', 'Best for', 'Important limitation'],
        rows: [
          [
            link('Cuelinks', CUELINKS_PUBLISHERS),
            'Bloggers and beginners seeking multiple retail campaigns.',
            'Individual campaign terms apply; Cuelinks retains part of commissions.',
          ],
          [
            link('EarnKaro', EARNKARO),
            'Sharing eligible shopping recommendations with an interested audience.',
            'Not every product or sharing channel qualifies; follow offer rules.',
          ],
          [
            link('Impact', IMPACT),
            'Software and SaaS affiliate partnerships.',
            'Individual brands may screen or reject applications.',
          ],
          [
            link('Admitad', ADMITAD),
            'Additional Indian and international campaigns.',
            'Apply to specific offers; payouts and holds vary.',
          ],
          [
            link('Hostinger referral', HOSTINGER),
            'Recommending hosting you personally use.',
            'Referral and full affiliate programs have different eligibility.',
          ],
        ],
      },
      {
        kind: 'note',
        title: 'Recommendation',
        text: 'Start with ONE platform, preferably Cuelinks for a new Indian content site. Add software-focused programs later, once your reviews and audience are established.',
      },
    ]),

    section('Step 3 (4–6 min): Add your site and select one campaign', [
      {
        kind: 'list',
        ordered: true,
        items: [
          'In your Cuelinks dashboard, add your website URL as your promotional property, if requested. For InfoVinci, that is https://infovinci.com/.',
          'Open the campaign directory and search for a retailer carrying a product you know.',
          'Read its commission rules, approval status, eligible countries and permitted traffic sources.',
          'Apply or activate it if required.',
        ],
      },
      {
        kind: 'note',
        title: 'Checkpoint',
        text: 'One relevant offer identified. If the offer requires approval, continue preparing your article while the application is reviewed.',
      },
    ]),

    section('Step 4 (6–8 min): Generate one tracked affiliate link', [
      {
        kind: 'list',
        ordered: true,
        items: [
          'Open the approved campaign or link tool in your publisher dashboard.',
          'Copy the exact retailer product-page URL, not a search results page.',
          'Generate a tracked deep link if the campaign allows it.',
          'Save the link and verify it leads to the correct product page.',
        ],
      },
      {
        kind: 'figure',
        name: 'affiliate-flow',
        caption: 'How a tracked link works: the reader goes from your review to the retailer, and a qualifying purchase can earn a commission once it is validated.',
      },
      {
        kind: 'note',
        title: 'Checkpoint',
        text: 'Tracking URL copied, only if your campaign is eligible and active. Otherwise save the ordinary product URL as a placeholder.',
      },
      { kind: 'h3', text: 'Example: Build a useful review around the link' },
      {
        kind: 'p',
        text: 'Choose a product you have used or researched carefully. For InfoVinci, a hands-on webcam review is a stronger first choice than a generic “best products” list.',
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          'Choose a specific purchase-intent topic: e.g., “EMEET C960 Ultra Review: Design, Privacy Shutter and Real-World Experience.”',
          'Explain who the product suits, what you tested, two or three benefits, at least one drawback and any relevant alternatives.',
          'Find the matching retailer/product in your affiliate dashboard. Check offer eligibility and allowed traffic sources.',
          'Generate a tracked deep link using the network tool, if available and approved.',
          'Add a visible “Check availability” link close to the verdict. Do not invent prices, discounts or test results.',
          'Click the published link yourself only to verify it resolves correctly; do not buy through your own link.',
        ],
      },
      {
        kind: 'note',
        title: 'Copy-ready review call to action',
        text: 'Interested in the EMEET C960 Ultra? Check the current availability and seller details here: [INSERT YOUR APPROVED AFFILIATE LINK].',
      },
    ]),

    section('Step 5 (8–10 min): Add disclosure, publish and share', [
      {
        kind: 'list',
        ordered: true,
        items: [
          'Open an existing relevant review, such as your EMEET webcam review.',
          'Place the approved tracked link beside a clear buying call to action.',
          'Add a visible affiliate disclosure near the link.',
          'Publish the update and share a useful summary on a permitted channel.',
        ],
      },
      {
        kind: 'note',
        title: 'Checkpoint',
        text: 'Article updated and shared, if the link was approved. If approval is pending, publish the review without a monetized link and update it later.',
      },
    ]),

    section('Free traffic methods for the days ahead', [
      {
        kind: 'list',
        items: [
          'LinkedIn: Post a useful mini-review with one original observation, a photo or test result, and a link to the full article.',
          'Relevant communities: Answer real questions first. Share your article only when community rules allow and it adds value.',
          'Google Search: Use specific titles, clear headings, original images and Search Console to monitor indexing and queries.',
          'Existing contacts: Share only with people who asked for a recommendation. Avoid bulk messages and unsolicited link drops.',
        ],
      },
      {
        kind: 'note',
        title: 'Copy-ready LinkedIn post',
        text: 'I recently tested the EMEET C960 Ultra webcam. The two features I appreciated most were its clean design and physical privacy shutter. I wrote a short, balanced review covering what worked for me and what buyers should consider: [ARTICLE URL]. (The article may contain affiliate links.)',
      },
    ]),

    section('Track the right numbers after launch', [
      {
        kind: 'table',
        head: ['Metric', 'Where to see it', 'What it tells you'],
        rows: [
          ['Search impressions and clicks', 'Google Search Console', 'Whether Google is showing your pages.'],
          ['Article visits', 'Your analytics tool', 'Whether people reach the review.'],
          ['Affiliate link clicks', 'Affiliate dashboard', 'Whether recommendations prompt interest.'],
          ['Confirmed conversions', 'Affiliate dashboard', 'Whether qualifying actions earn commission.'],
          ['Approved payout', 'Affiliate dashboard', 'What is actually payable after validation.'],
        ],
      },
      {
        kind: 'figure',
        name: 'commission-funnel',
        caption: 'The illustrative calculation below, step by step. Bar lengths are not to scale.',
      },
      {
        kind: 'note',
        title: 'Illustration only',
        text: '100 article visitors × 10% affiliate-link click rate × 2% buyer conversion × ₹300 per sale = ₹60 expected commission. Real outcomes can be ₹0; these rates are hypothetical, not forecasts.',
        warn: true,
      },
    ]),

    section('Seven-day execution plan', [
      {
        kind: 'table',
        head: ['Day', 'Single priority'],
        rows: [
          ['1', 'Complete essential pages; register with Cuelinks; identify one eligible campaign.'],
          ['2', 'Improve and monetize one firsthand product review if approved.'],
          ['3', 'Publish one helpful LinkedIn post and engage with relevant replies.'],
          ['4', 'Check Search Console indexing; fix inaccessible or thin pages.'],
          ['5', 'Create one more useful review or comparison based on genuine experience.'],
          ['6', 'Explore one relevant SaaS offer through Impact or another network.'],
          ['7', 'Review visits, clicks and conversions; improve the article with the strongest interest.'],
        ],
      },
    ]),

    section('Mistakes to avoid', [
      {
        kind: 'list',
        items: [
          'Assuming “free to join” means automatic campaign approval.',
          'Expecting earnings in 10 minutes or treating illustrative figures as guaranteed income.',
          'Applying to many unrelated programs before producing useful content.',
          'Publishing generic AI-generated reviews without firsthand evidence or verification.',
          'Hiding affiliate relationships, copying product images without permission or quoting unverified prices.',
          'Spamming communities, buying fake clicks or purchasing through your own referral link.',
        ],
      },
    ]),

    section('Frequently asked questions', [
      { kind: 'h3', text: 'Can I start with zero traffic?' },
      {
        kind: 'p',
        text: 'Yes, you can prepare the website and apply to beginner-accessible networks. But without interested visitors, you should not expect commissions.',
      },
      { kind: 'h3', text: 'Do I need to pay for SEO tools?' },
      {
        kind: 'p',
        text: 'No. Start with Google Search Console and your affiliate dashboard. Additional tools are optional.',
      },
      { kind: 'h3', text: 'Which niche should a technical founder choose?' },
      {
        kind: 'p',
        text: 'Choose products and services you know: developer tools, AI coding assistants, hosting and practical hardware. Genuine experience is more useful than chasing the highest advertised commission.',
      },
      { kind: 'h3', text: 'When will I get paid?' },
      {
        kind: 'p',
        text: 'Only after the network and merchant validate qualifying conversions and you meet payout requirements. Timing and thresholds differ by program.',
      },
    ]),

    section('Official resources and verification links', [
      {
        kind: 'list',
        items: [
          [link('Cuelinks publishers', CUELINKS_PUBLISHERS)],
          [link('Cuelinks signup', CUELINKS_SIGNUP)],
          [link('Cuelinks terms', 'https://www.cuelinks.com/terms')],
          [link('EarnKaro', EARNKARO)],
          [link('Impact publishers', IMPACT)],
          [link('Admitad India', ADMITAD)],
          [link('Hostinger eligibility', HOSTINGER)],
          [link('Google Search Console', SEARCH_CONSOLE)],
        ],
      },
      {
        kind: 'note',
        title: 'Editorial note',
        text: 'Program availability, commissions, approval requirements and payout rules change. Verify the current campaign terms in your account before publishing links. This guide is educational, not a promise of income.',
      },
    ]),
  ],
}

export default guide
