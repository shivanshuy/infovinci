import type { ReactNode } from 'react'
import { useT } from '../i18n/I18nProvider'
import { hasAffiliatePrograms, type Provider } from '../data/providers'
import { hasOfferPrograms } from '../content/offers'
import type { Offer } from '../content/types'

/**
 * Every outbound commercial link goes through here.
 *
 * Centralising this means the `rel` policy is enforced in one place instead of
 * being forgotten on page 40. Search engines require `sponsored` on paid links;
 * `noopener` prevents the opened tab from touching `window.opener`.
 */
type AffiliateLinkProps = {
  provider: Provider
  className?: string
  children: ReactNode
  /** Used for analytics later; rendered as a data attribute today. */
  placement?: string
}

export function AffiliateLink({
  provider,
  className,
  children,
  placement = 'default',
}: AffiliateLinkProps) {
  // Until an affiliate program is joined, fall back to the plain site URL so the
  // page still works. `isAffiliate` keeps the disclosure honest.
  const isAffiliate = provider.affiliateUrl.trim().length > 0
  const href = isAffiliate ? provider.affiliateUrl : provider.siteUrl

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel={isAffiliate ? 'sponsored nofollow noopener' : 'noopener'}
      data-provider={provider.slug}
      data-placement={placement}
      data-affiliate={isAffiliate ? 'true' : 'false'}
    >
      {children}
    </a>
  )
}

/** Same outbound policy as AffiliateLink, for any offer in the catalog. */
export function OfferLink({
  offer,
  className,
  children,
  placement = 'default',
}: {
  offer: Offer
  className?: string
  children: ReactNode
  placement?: string
}) {
  const isAffiliate = offer.affiliateUrl.trim().length > 0
  const href = isAffiliate ? offer.affiliateUrl : offer.merchantUrl

  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel={isAffiliate ? 'sponsored nofollow noopener' : 'noopener'}
      data-offer={offer.id}
      data-placement={placement}
      data-affiliate={isAffiliate ? 'true' : 'false'}
    >
      {children}
    </a>
  )
}

/**
 * Disclosure that must appear above any affiliate link.
 *
 * Hidden until a program is actually joined. Telling readers we earn a
 * commission when every outbound link is a plain pricing URL is false, and
 * false commercial copy is worse than no copy.
 */
export function AffiliateDisclosure() {
  const t = useT()
  if (!hasAffiliatePrograms() && !hasOfferPrograms()) return null
  return <p className="aff-note">{t('disclosure.short')}</p>
}
