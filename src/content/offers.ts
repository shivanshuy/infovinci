import type { Offer } from './types'
import { PROVIDERS } from '../data/providers'

/**
 * Offer links.
 *
 * Add a merchant once here. Reviews, guides, and pages then point at `offerId`.
 * Leave `affiliateUrl` empty until the program is joined — the button still
 * opens `merchantUrl`, and the paid-link disclosure stays hidden.
 *
 * To add an offer:
 *   1. Copy one object below.
 *   2. Give it a new `id`.
 *   3. Put that id on the review or guide as `offerId`.
 */

const PROVIDER_OFFERS: Offer[] = PROVIDERS.map((provider) => ({
  id: provider.slug,
  name: provider.name,
  merchantUrl: provider.siteUrl,
  affiliateUrl: provider.affiliateUrl,
  cta: `Visit ${provider.name}`,
}))

/** Extra offers that are not GPU-cloud providers. Add new merchants here. */
export const EXTRA_OFFERS: Offer[] = [
  // {
  //   id: 'example-keyboard',
  //   name: 'Example Keyboard',
  //   merchantUrl: 'https://example.com/keyboard',
  //   affiliateUrl: '',
  //   cta: 'Check price',
  // },
]

export const OFFERS: Offer[] = [...PROVIDER_OFFERS, ...EXTRA_OFFERS]

export const OFFERS_BY_ID = Object.fromEntries(OFFERS.map((offer) => [offer.id, offer])) as Record<
  string,
  Offer
>

export function offerById(id: string | undefined): Offer | undefined {
  return id ? OFFERS_BY_ID[id] : undefined
}

export function hasOfferPrograms(): boolean {
  return OFFERS.some((offer) => offer.affiliateUrl.trim().length > 0)
}
