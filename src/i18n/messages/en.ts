/**
 * English message catalogue — the reference shape.
 *
 * Every other locale must export an object with the same keys. TypeScript
 * enforces that, so a missing translation is a build error rather than a
 * blank string in production.
 *
 * Placeholders use `{name}` and are filled by `t('key', { name: 'value' })`.
 */
export const en = {
  'nav.home': 'Home',
  'nav.compare': 'Compare',
  'nav.learn': 'Guides',
  'nav.blog': 'Blog',
  'nav.about': 'About',
  'nav.language': 'Language',
  'nav.theme': 'Theme',
  'nav.theme.light': 'White Dwarf',
  'nav.theme.dark': 'Black Hole',
  'nav.theme.toggle': 'Choose a theme',
  'nav.skipToContent': 'Skip to content',

  'common.related': 'Related',
  'common.notFound.title': 'Page not found',
  'common.notFound.body': 'That route doesn’t exist.',
  'common.notFound.cta': 'Go home',
  'common.checkPrice': 'Check price',
  'common.visit': 'Visit',
  'common.perHour': '/hr',
  'common.perMonth': 'per month',
  'common.perGpuHour': '/GPU-hr',
  'common.updated': 'Updated {date}',
  'common.verified': 'Verified {date}',
  'common.reviewed': 'Reviewed {date}',
  'common.verifiedOn': 'Rates verified {date}.',

  'disclosure.short':
    'Affiliate disclosure: this page contains affiliate links. Infovinci may earn a commission if you buy through them, at no extra cost to you. It does not change the verdict.',

  'home.title': 'Tech reviews and guides',
  'home.lead':
    'Infovinci reviews tech products and gadgets, and writes guides that explain the tech.',
  'home.kicker': 'Infovinci',
  'home.heroTitle': 'We review products. We also write the guides.',
  'home.heroLead':
    'Infovinci is a review site for tech and gadgets. Read a review when you want a clear verdict, and a guide when you want the idea explained.',
  'home.heroPhotoAlt': 'A scored phone with a review card, a laptop and camera on the test bench, and an open guide',
  'home.product.kicker': 'Today’s pick',
  'home.product.title': '{name} is the cheapest verified H100 hour right now',
  'home.benefitsTitle': 'Reviews you can trust',
  'home.benefit.dated': 'Clear verdicts',
  'home.benefit.datedBody': 'Each review says what the product is good at, and who should skip it.',
  'home.benefit.tested': 'The catch, written down',
  'home.benefit.testedBody': 'The downside sits next to the pretty claim, so you can decide with both.',
  'home.benefit.catch': 'Guides that explain',
  'home.benefit.catchBody': 'When a review uses a term you have not met yet, a guide walks through it.',
  'home.benefit.score': 'Independent scores',
  'home.benefit.scoreBody': 'Rankings follow the review, not a sales pitch.',
  'home.howTitle': 'How it works',
  'home.how.1': 'Compare the hour',
  'home.how.1Body': 'See who is cheapest for the GPU you actually need.',
  'home.how.2': 'Read the review',
  'home.how.2Body': 'Check what held, what broke, and how long we tested.',
  'home.how.3': 'Rent with your eyes open',
  'home.how.3Body': 'Open the provider page when the job and the price both fit.',
  'home.ctaCompare': 'Compare prices',
  'home.ctaReviews': 'Read reviews',
  'home.ctaGuides': 'Browse guides',
  'home.featuredReviews': 'Reviews',
  'home.reviewsLead': 'Reliable reviews of the products we cover. Start with a score, then read the full verdict.',
  'home.featuredGuides': 'Guides',
  'home.guidesLead': 'Step-by-step guides to SEO, keyword research, and affiliate publishing.',
  'home.featuredBlog': 'Blog',
  'home.blogLead': 'Technical deep dives, explainers, and notes on AI, agents, and infrastructure.',
  'home.allBlog': 'All blog posts',
  'home.allReviews': 'All reviews',
  'home.chooseTitle': 'Choose by what you are doing',
  'home.chooseLead':
    'The cheapest hour is the wrong answer if the machine disappears mid-run. Match the provider to the job.',
  'home.buyingGuides': 'Buying guides',
  'home.startHere': 'Start here',
  'home.allProviders': 'All providers',
  'home.fromLearn': 'Guides that help you choose',
  'home.openGuide': 'Open the comparison',
  'home.trust.verified': 'Rates verified',
  'home.trust.providers': 'Providers reviewed',
  'home.trust.hours': 'GPU-hours tested',
  'home.trust.handsOn': 'Hands-on',
  'home.trust.independent': 'Independent scoring',
  'home.heroSpotLabel': 'Lowest H100 SXM rate',
  'home.heroSpotMeta': '{name} is the cheapest verified hour right now.',


  'table.provider': 'Provider',
  'table.bestFor': 'Best for',
  'table.billing': 'Billing',
  'table.gpu': 'GPU',
  'table.cheaper': 'Cheaper',
  'table.cheapest': 'Cheapest',
  'table.caption.hour': '{model} on-demand price per GPU-hour, cheapest first',
  'table.caption.grid': 'GPU cloud on-demand price per GPU-hour by provider',
  'table.caption.pair': '{a} and {b} price per GPU-hour',

  'calc.title': 'GPU cloud cost calculator',
  'calc.lead': 'Monthly cost at your usage, from verified on-demand rates.',
  'calc.gpu': 'GPU',
  'calc.gpus': 'GPUs',
  'calc.hours': 'Hours per day',
  'calc.saving': 'Switching from {from} to {to} saves {amount} per month at this usage.',
  'calc.stamp': 'Storage, egress, and tax are excluded.',

  'page.best.pickIf': 'Pick {name} if…',
  'page.best.method': 'How these numbers were collected',
  'page.best.methodBody':
    'Every rate was read from the provider’s own pricing page on {date} and normalised to USD per GPU per hour, on demand, for a single GPU. Marketplace providers such as Vast.ai publish a range rather than a fixed rate, so the median is shown with the floor beneath it. Storage, egress, and tax are excluded. Prices change — check the provider before you commit.',
  'page.best.atGlance': 'At a glance',
  'page.best.otherComparisons': 'Other comparisons',

  'page.guide.hiddenCosts': 'The costs most comparisons leave out',
  'page.guide.worked': 'Worked example',

  'spec.bestFor': 'Best for',
  'spec.billing': 'Billing',
  'spec.regions': 'Regions',
  'spec.freeTier': 'Free tier',
  'spec.pricesRead': 'Prices read',
  'spec.noneListed': 'None listed',


  'home.verdictCheapest': 'is cheapest at {price} per H100 SXM hour.',
  'home.verdictGap': '{name} costs {amount} more per hour at the same GPU.',
  'home.jumpTo': 'Jump to section',
  'home.chipCompare': 'Compare',
  'home.chipCalculator': 'Calculator',
  'home.chipPages': 'Guides',
  'home.topPicks': 'Top picks by GPU',
  'home.providerList': 'Providers we track',
  'home.learnLead':
    'Training, inference, and infrastructure explainers. Read these when you need to know which GPU and which provider the job actually needs.',
  'home.allGuides': 'All guides',
  'home.newsletter.title': 'Weekly price drop',
  'home.newsletter.body': 'One email a week when GPU prices move. No spam.',
  'home.newsletter.email': 'Email address',
  'home.newsletter.submit': 'Subscribe',
  'home.newsletter.done': 'Thanks — check your inbox to confirm.',

  'footer.compare': 'Compare',
  'footer.reviews': 'Reviews',
  'footer.learn': 'Guides',

  'footer.about': 'About',
  'footer.contact': 'Contact',
  'footer.privacy': 'Privacy Policy',
  'footer.disclosure': 'Affiliate disclosure',
  'footer.hello': 'Write anytime. We read every note.',
  'footer.blurb':
    'Reliable reviews of tech and gadgets, plus guides that explain the tech.',
  'footer.updated': 'Updated {date}',

  'about.title': 'Hi. I review gadgets, and I write the guides that explain them.',
  'about.lead':
    'Infovinci is a desk of product reviews, plus the short guides that sit beside them.',
  'about.kicker': 'The person behind the notebook',
  'about.jump': 'On this page',
  'about.bioTitle': 'Who writes this',
  'about.bioBody':
    'I review tech and gadgets — keyboards, monitors, software, and whatever else is worth a verdict. Each review says what works, what does not, and who should skip it. When a word on the box needs explaining, I write a guide.',
  'about.bioBody2':
    'The reviews are meant to be reliable: a score, the catch next to the praise, and a date. If a review feels too kind, or a guide skipped the part you needed, write me. I read every note.',
  'about.emailLabel': 'Write to me',
  'about.hello': 'Corrections, questions, and “this review looks wrong” notes all land in the same inbox.',
  'about.howWeWork': 'What we do',
  'about.howWeWorkBody':
    'Infovinci reviews tech products and gadgets, then writes guides that explain the ideas behind them. A review is for the verdict. A guide is for the how and the why.',
  'about.method': 'How we write reviews',
  'about.methodRead': 'We look at the product.',
  'about.methodReadBody':
    'Each review starts from the product itself: what it claims, what it is for, and where those two things do not match.',
  'about.methodNormalise': 'We write the catch.',
  'about.methodNormaliseBody':
    'The downside sits next to the praise. A score without the reason is just a number.',
  'about.methodVerify': 'We date the work.',
  'about.methodVerifyBody':
    'Reviews and guides carry a date. The latest review is from {date}. If something is stale, it is marked, not quietly kept.',
  'about.howWeEarn': 'How we make money',
  'about.howWeEarnBody':
    'Infovinci may earn a commission when you buy through a marked affiliate link. Commissions never change the price you pay and never change a verdict — a provider does not move up a table because it pays more. The full policy is on the affiliate disclosure page.',
  'about.independence': 'Editorial independence',
  'about.independenceBody':
    'Scores follow the written review, not a sales pitch. A product ranks because of what the review found, not because of a commercial relationship.',
  'about.covered': 'What we cover',
  'about.moreSoon': 'More categories go live after hands-on testing.',

  'disclosure.title': 'Affiliate disclosure',
  'disclosure.lead':
    'Some links on Infovinci go to merchants who pay us a commission. This page explains which links those are, what it costs you, and how it affects what we recommend.',
  'disclosure.how': 'Which links earn a commission',
  'disclosure.howBody':
    'When a link is an affiliate link it is marked rel="sponsored" in the page source, and the article that carries it shows a disclosure before the link. A link that is not marked earns us nothing.',
  'disclosure.what': 'What that means for you',
  'disclosure.whatBody':
    'You pay the merchant’s price, not a marked-up one. The commission comes out of their margin, and it is the same rate whether you buy through our link or find the product yourself.',
  'disclosure.ranking': 'How ranking works',
  'disclosure.rankingBody':
    'Reviews are scored from the written pros, cons, and test method. A provider does not move up a table because it pays more. Where two products are close, the cheaper or better-documented one wins, whatever the commission.',
  'disclosure.links': 'Programs we take part in',
  'disclosure.linksBody':
    'Infovinci joins affiliate programs case by case. A provider appears in a table because we tested it, not because it has a program — several providers we cover pay nothing at all.',
  'disclosure.summary': 'In one sentence',
  'disclosure.summaryBody':
    'Affiliate links are marked, they never change your price, and they never change the verdict.',

  'state.loading': 'Loading…',
  'state.loadingPrices': 'Loading verified prices',
  'state.loadingPage': 'Loading page',
  'state.error.title': 'That didn’t load',
  'state.error.body': 'Something went wrong on our side. Try again, or go back to the reviews.',
  'state.error.retry': 'Try again',
  'state.noResults': 'Nothing matches “{query}”.',
  'state.clearSearch': 'Clear search',
  'state.stale':
    'These prices were last checked {days} days ago on {date}. Confirm on the provider’s page before you commit.',

  'review.overall': 'Overall',
  'review.by': 'Reviewed by {author}',
  'review.reviewedOn': 'reviewed {date}',
  'review.tested': '{hours} GPU-hours tested',
  'review.pros': 'What works',
  'review.cons': 'What doesn’t',
  'review.method': 'How we tested this',
  'review.score.price': 'Price',
  'review.score.reliability': 'Reliability',
  'review.score.docs': 'Documentation',
  'review.score.support': 'Support',
  'review.score.average': 'Average of four',
  'review.readFull': 'Read the full review',
  'review.reviews': 'Reviews',

  'listing.latestReview': 'Latest review',
  'listing.latestGuide': 'Latest guide',
  'listing.latestBlog': 'Latest post',

  'page.reviews.title': 'Tech and gadget reviews',
  'page.reviews.lead':
    'Reliable reviews of the products we cover. Each one says what works, what does not, and who it is for.',

  'page.guides.title': 'Guides',
  'page.guides.kicker': 'The notebook',
  'page.guides.lead':
    'Short, practical notes that explain the tech. Read one when a review uses a term you want unpacked.',
  'guides.readFull': 'Read the guide',
  'guides.nextStep': 'Want the verdict too?',
  'guides.nextStepBody':
    'A guide explains the idea. A review tells you whether the product is worth it.',
  'guides.compareCta': 'Browse reviews',
  'guides.reviewCta': 'Read the reviews',

  'page.blog.title': 'Blog',
  'page.blog.kicker': 'Notes & deep dives',
  'page.blog.lead':
    'Technical articles, explainers, and experiments on AI, agents, infrastructure, and hardware.',
  'page.blog.all': 'All posts',
  'blog.readFull': 'Read the post',
  'blog.search': 'Search blog',
  'blog.searchPlaceholder': 'Search blog…',
  'blog.results': '{count} results for “{query}”',
  'blog.resultsLabel': 'Results for your search',

  'category.all': 'All',
  'category.filter': 'Filter by category',
  'category.empty': 'Nothing in this category yet.',
  'category.pricesOnly':
    'No review here yet — the comparison above is built from published provider pricing, not from hands-on testing.',
  'kind.best': 'Price comparison',
  'kind.versus': 'Head to head',
  'kind.guide': 'Guide',

  'category.seeAll': 'All {label}',

  'guides.search': 'Search guides',
  'guides.searchPlaceholder': 'Search guides…',
  'guides.results': '{count} results for “{query}”',
  'guides.resultsLabel': 'Results for your search',
  'review.comingSoon': 'Coming soon',
  'review.comingSoonBody':
    'These categories are planned. Each needs real hands-on testing before anything is published here.',
  'review.newest': 'Newest review',
  'review.topPick': 'Top pick',
  'review.topRated': 'Top rated',
  'review.byUseCase': 'By use case',
  'review.products': 'Products',
  'review.latest': 'Latest reviews',
  'review.search': 'Search reviews',
  'review.searchPlaceholder': 'Search reviews…',
  'review.allReviews': 'All reviews',
  'review.allShownAbove': 'Every review in this view is shown above.',
  'page.guides.all': 'All guides',
  'review.openCategory': 'Open {label}',
  'review.allInCategory': 'All {label} reviews',
  'review.untested': 'Not yet tested',
  'review.specs': 'At a glance',
  'review.pricing': 'Current pricing',
  'review.verdict': 'Verdict',
  'review.verdictBody':
    'We scored {name} {score} out of 5 overall. That is not the plain average of the four sub-scores ({average}), which is the figure a reader can reproduce from the table above; the headline weights build quality and day-to-day use above the sub-score average, because those are what a reader lives with. Both numbers come from the same pros and cons.',
  'review.verdictBodyEven':
    'We scored {name} {score} out of 5 overall, which is the plain average of the four sub-scores above. Nothing is weighted or adjusted between the two — the category table and the headline figure are the same judgement expressed twice.',
  'review.moreIn': 'More {label}',
  'review.otherReviews': 'Other reviews',
  'home.use.cheapest': 'Lowest hourly rate',
  'home.use.training': 'Multi-GPU training',
  'home.use.inference': 'Serving a model',
  'home.use.beginners': 'First GPU cloud',

  'engage.share': 'Share',
  'engage.back': 'Back to previous page',
  'engage.copy': 'Copy link',
  'engage.copied': 'Copied',
  'engage.toc': 'On this page',
  'engage.related': 'Related',
  'engage.offer': 'Where to get it',
  'engage.readTime': '{minutes} min read',
  'engage.readTimeLabel': 'Reading time',
  'engage.publishedLabel': 'Published',
  'engage.page': 'Page',
  'engage.shareX': 'Share on X',
  'engage.shareLinkedIn': 'Share on LinkedIn',
}

export type Messages = typeof en
export type MessageKey = keyof Messages
