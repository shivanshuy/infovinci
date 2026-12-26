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
  'common.verifiedOn': 'Rates verified {date}.',

  'disclosure.short':
    'Infovinci earns a commission when you sign up through links on this page. It does not change the price you pay, and it does not affect how we rank providers.',

  'home.title': 'GPU cloud reviews and prices',
  'home.lead':
    'On-demand GPU prices per hour, read from each provider’s own pricing page.',
  'home.kicker': 'Independent GPU cloud reviews',
  'home.heroTitle': 'Pick a GPU cloud with the price, the catch, and the review in one place',
  'home.heroLead':
    'We rent the machines, date every rate, and write the downside next to the headline number. Start with the comparison, then read the review before you sign up.',
  'home.ctaCompare': 'Compare prices',
  'home.ctaReviews': 'Read reviews',
  'home.ctaGuides': 'Browse guides',
  'home.featuredReviews': 'Provider reviews',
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
  'footer.learn': 'Learn',
  'footer.about': 'About',
  'footer.disclosure': 'Affiliate disclosure',
  'footer.blurb':
    'GPU cloud prices, read from each provider’s own pricing page and dated so you know how fresh they are.',
  'footer.updated': 'Prices verified {date}',

  'about.title': 'How Infovinci works',
  'about.lead':
    'We compare GPU cloud prices so you can pick a provider without opening nine pricing pages.',
  'about.howWeWork': 'What we do',
  'about.howWeWorkBody':
    'Infovinci tracks what GPU cloud providers charge per GPU-hour, normalises every rate to the same unit, and shows it in one table. Where a provider runs a marketplace with variable pricing, we show the median and the floor rather than a single misleading number.',
  'about.method': 'How we collect prices',
  'about.methodRead': 'We read the source.',
  'about.methodReadBody':
    'Every price comes from the provider’s own pricing page. We do not use aggregator estimates or second-hand figures.',
  'about.methodNormalise': 'We normalise.',
  'about.methodNormaliseBody':
    'Rates are converted to USD per GPU per hour, on demand, for a single GPU, so the comparison is like for like. Multi-GPU discounts are noted, not hidden.',
  'about.methodVerify': 'We date everything.',
  'about.methodVerifyBody':
    'Each provider carries the date its prices were read. The catalog was last verified {date}. If a price is stale, it is marked, not quietly kept.',
  'about.howWeEarn': 'How we make money',
  'about.howWeEarnBody':
    'Infovinci does not currently earn affiliate commissions. Links go to each provider’s own pricing page. If that changes, this page and a disclosure will say so before any paid link goes live.',
  'about.independence': 'Editorial independence',
  'about.independenceBody':
    'Tables are sorted by price, which is a number, not an opinion. Rankings follow the measured rates and the written review, not a commercial relationship.',
  'about.covered': 'Providers we track',

  'disclosure.title': 'How links work',
  'disclosure.lead':
    'Infovinci does not currently take affiliate commissions. This page will change if that becomes true.',
  'disclosure.how': 'Where the links go',
  'disclosure.howBody':
    'Check price and Visit open the provider’s own pricing or product page. They are ordinary outbound links.',
  'disclosure.what': 'What that means for you',
  'disclosure.whatBody':
    'You pay the provider directly. Infovinci does not add a fee, and it does not currently receive a commission from those clicks.',
  'disclosure.ranking': 'How ranking works',
  'disclosure.rankingBody':
    'Price tables are sorted by verified GPU-hour rate, cheapest first. Reviews are scored from the written pros, cons, and test method.',
  'disclosure.links': 'If this changes',
  'disclosure.linksBody':
    'If Infovinci joins an affiliate program, paid links will be marked, and a disclosure will appear on pages that carry them.',
  'disclosure.summary': 'In one sentence',
  'disclosure.summaryBody':
    'Today the links are plain provider pages, and Infovinci does not earn a commission from them.',

  'state.loading': 'Loading…',
  'state.loadingPrices': 'Loading verified prices',
  'state.loadingPage': 'Loading page',
  'state.error.title': 'That didn’t load',
  'state.error.body': 'Something went wrong on our side. Try again, or compare providers instead.',
  'state.error.retry': 'Try again',
  'state.noResults': 'Nothing matches “{query}”.',
  'state.clearSearch': 'Clear search',
  'state.stale':
    'These prices were last checked {days} days ago on {date}. Confirm on the provider’s page before you commit.',

  'review.overall': 'Overall',
  'review.by': 'Reviewed by {author}',
  'review.reviewedOn': 'last used {date}',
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

  'page.reviews.title': 'GPU cloud provider reviews',
  'page.reviews.lead':
    'Hands-on reviews of the providers we track. Each one states how many GPU-hours we ran and what we ran on them.',

  'page.guides.title': 'Guides',
  'page.guides.lead':
    'Training, inference, agents, and infrastructure explainers. Use them to decide which GPU and which provider the work actually needs.',
  'guides.readFull': 'Read the guide',
  'guides.nextStep': 'Need a GPU for this?',
  'guides.nextStepBody':
    'Compare current GPU-hour rates, then read the provider review before you rent a machine.',
  'guides.compareCta': 'Compare GPU prices',
  'guides.reviewCta': 'Read provider reviews',

  'category.all': 'All',
  'category.filter': 'Filter by category',
  'category.empty': 'Nothing in this category yet.',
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
  'review.allInCategory': 'Every {label} review',
  'review.untested': 'Not yet tested',
  'review.specs': 'At a glance',
  'review.pricing': 'Current pricing',
  'review.verdict': 'Verdict',
  'review.verdictBody':
    'We scored {name} {score} out of 5. The pros and cons above are what moved the score — nothing else.',
  'review.moreIn': 'More {label}',
  'review.otherReviews': 'Other reviews',
  'home.use.cheapest': 'Lowest hourly rate',
  'home.use.training': 'Multi-GPU training',
  'home.use.inference': 'Serving a model',
  'home.use.beginners': 'First GPU cloud',
}

export type Messages = typeof en
export type MessageKey = keyof Messages
