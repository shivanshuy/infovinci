import { SITE_URL } from './Seo'

/**
 * Structured data builders.
 *
 * Each function returns a plain object for `<Seo jsonLd={…}>`. Kept separate
 * from the components so the shapes can be unit-tested and reused, and so the
 * page files stay about layout rather than schema.
 *
 * Rules that matter for validity:
 *  - `@context` is required on the top-level object only.
 *  - `Review` needs `itemReviewed`, `reviewRating`, and `author`.
 *  - `Product` needs at least `name`; `offers` and `aggregateRating` make it
 *    eligible for rich results.
 *  - `BreadcrumbList` positions start at 1 and must be contiguous.
 */

/* —— Site-wide —— */

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Infovinci',
    url: SITE_URL,
    logo: `${SITE_URL}/logo512.png`,
    description:
      'Independent reviews of tech products and gadgets, with guides that explain the tech.',
    sameAs: [],
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'Infovinci',
    url: SITE_URL,
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/reviews?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

/* —— Breadcrumbs —— */

export type CrumbInput = { label: string; to?: string }

export function breadcrumbJsonLd(items: CrumbInput[], localePrefix = '') {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.to ? { item: `${SITE_URL}${localePrefix}${item.to}` } : {}),
    })),
  }
}

/* —— Reviews —— */

export function reviewJsonLd(input: {
  subject: string
  score: number
  summary: string
  body: string
  author: string
  datePublished: string
  url: string
  category: string
  pros?: string[]
  cons?: string[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Review',
    itemReviewed: {
      '@type': 'Product',
      name: input.subject,
      category: input.category,
    },
    reviewRating: {
      '@type': 'Rating',
      ratingValue: input.score,
      bestRating: 5,
      worstRating: 1,
    },
    name: `${input.subject} review`,
    reviewBody: input.body,
    description: input.summary,
    author: { '@type': 'Organization', name: input.author, url: SITE_URL },
    publisher: { '@type': 'Organization', name: 'Infovinci', url: SITE_URL },
    datePublished: input.datePublished,
    url: input.url,
    ...(input.pros && input.pros.length > 0
      ? { positiveNotes: { '@type': 'ItemList', itemListElement: input.pros } }
      : {}),
    ...(input.cons && input.cons.length > 0
      ? { negativeNotes: { '@type': 'ItemList', itemListElement: input.cons } }
      : {}),
  }
}

/** A provider's price as an `Offer`, for the comparison table pages. */
export function providerOfferJsonLd(input: {
  name: string
  url: string
  price: number
  description: string
}) {
  return {
    '@type': 'Offer',
    name: input.name,
    url: input.url,
    price: input.price.toFixed(2),
    priceCurrency: 'USD',
    description: input.description,
    availability: 'https://schema.org/InStock',
  }
}

/* —— Lists —— */

export function itemListJsonLd(input: {
  name: string
  items: { name: string; url: string }[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: input.name,
    numberOfItems: input.items.length,
    itemListElement: input.items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: item.url,
    })),
  }
}

/* —— Articles —— */

export function articleJsonLd(input: {
  headline: string
  description: string
  url: string
  datePublished: string
  dateModified?: string
  author?: string
  image?: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: input.headline,
    description: input.description,
    url: input.url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': input.url },
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: {
      '@type': 'Organization',
      name: input.author ?? 'Infovinci',
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Infovinci',
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/logo512.png` },
    },
    ...(input.image ? { image: input.image } : {}),
  }
}

/** Q&A pairs rendered as a `FAQPage`, so search engines can lift the answers. */
export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

/** Wraps multiple schema objects into one `@graph` so a page emits one script. */
export function graph(...nodes: object[]) {
  return {
    '@context': 'https://schema.org',
    '@graph': nodes.map((node) => {
      // Strip any per-node @context; only the graph root carries it.
      const { '@context': _ctx, ...rest } = node as Record<string, unknown>
      return rest
    }),
  }
}
