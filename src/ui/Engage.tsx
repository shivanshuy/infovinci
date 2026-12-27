import { useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import { offerById } from '../content/offers'
import { OfferLink } from '../affiliate/AffiliateLink'
import { LocaleLink } from './LocaleLink'
import { ShareIcon } from './playful'

/**
 * Share row.
 *
 * One line, three small square buttons, each an illustrated icon. The old
 * version was a text pill for every network, which wrapped onto two lines in the
 * narrow guide rail and read as a list of words rather than a row of actions.
 * Icons are labelled for screen readers, and the copy button announces the
 * result through `aria-live`.
 */
export function ShareBar({ title }: { title: string }) {
  const { t } = useI18n()
  const [copied, setCopied] = useState(false)
  const url = typeof window === 'undefined' ? '' : window.location.href

  async function copyLink() {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(url)
      } else {
        const field = document.createElement('textarea')
        field.value = url
        field.setAttribute('readonly', '')
        field.style.position = 'fixed'
        field.style.left = '-9999px'
        document.body.appendChild(field)
        field.select()
        document.execCommand('copy')
        field.remove()
      }
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  const encoded = encodeURIComponent(url)
  const text = encodeURIComponent(title)

  return (
    <div className="engage-share" aria-label={t('engage.share')}>
      <span className="engage-share__label">{t('engage.share')}</span>
      <div className="engage-share__row">
        <button
          type="button"
          className="engage-share__btn"
          onClick={copyLink}
          title={copied ? t('engage.copied') : t('engage.copy')}
          aria-label={copied ? t('engage.copied') : t('engage.copy')}
          aria-live="polite"
        >
          <ShareIcon id="copy" />
        </button>
        <a
          className="engage-share__btn"
          href={`https://twitter.com/intent/tweet?url=${encoded}&text=${text}`}
          target="_blank"
          rel="noopener noreferrer"
          title={t('engage.shareX')}
          aria-label={t('engage.shareX')}
        >
          <ShareIcon id="x" />
        </a>
        <a
          className="engage-share__btn"
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encoded}`}
          target="_blank"
          rel="noopener noreferrer"
          title={t('engage.shareLinkedIn')}
          aria-label={t('engage.shareLinkedIn')}
        >
          <ShareIcon id="linkedin" />
        </a>
      </div>
    </div>
  )
}

export function OfferBox({
  offerId,
  placement,
}: {
  offerId?: string
  placement: string
}) {
  const { t } = useI18n()
  const offer = offerById(offerId)
  if (!offer) return null

  return (
    <aside className="engage-offer">
      <p className="engage-offer__kicker">{t('engage.offer')}</p>
      <p className="engage-offer__name">{offer.name}</p>
      <OfferLink offer={offer} className="aff-cta" placement={placement}>
        {offer.cta ?? `${t('common.visit')} ${offer.name}`}
      </OfferLink>
    </aside>
  )
}

/**
 * Contents for a guide.
 *
 * Rendered as a `.landing-widget` — the same bordered box the home page and the
 * review index use for their left panel. Reusing that class rather than styling
 * a new one keeps the rail visually identical to the rest of the site: same
 * border, radius, padding, and the small orange square before the title.
 */
export function Toc({ items }: { items: { id: string; label: string }[] }) {
  const { t } = useI18n()
  if (items.length === 0) return null
  return (
    <nav className="landing-widget engage-toc" aria-label={t('engage.toc')}>
      <h2 className="landing-widget__title">
        <span className="landing-widget__title-icon" aria-hidden />
        {t('engage.toc')}
      </h2>
      <ol className="engage-toc__list">
        {items.map((item) => (
          <li key={item.id}>
            <a href={`#${item.id}`}>{item.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function RelatedLinks({
  title,
  items,
}: {
  title: string
  items: { to: string; label: string }[]
}) {
  if (items.length === 0) return null
  return (
    <section className="engage-related">
      <h2 className="engage-related__title">{title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.to}>
            <LocaleLink to={item.to}>{item.label}</LocaleLink>
          </li>
        ))}
      </ul>
    </section>
  )
}
