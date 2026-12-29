import type { ReactNode } from 'react'
import { LocaleLink } from './LocaleLink'
import { AffiliateDisclosure } from '../affiliate/AffiliateLink'
import { StarRating } from './Review'

/**
 * The one hero block, used by every page.
 *
 * Structure is fixed so the first screen is identical everywhere:
 *   eyebrow → title → verdict → meta row (hours, score, CTA) → disclosure
 *
 * Pages pass content, never layout. That is what keeps the reviews index, the
 * guides index, and the category hubs visually identical — the earlier drift
 * happened because each page assembled its own header.
 */
export type HeroBlockProps = {
  eyebrow: string
  title: string
  verdict: ReactNode
  /** Hours or other provenance, shown left of the score. */
  meta?: string
  /** Score out of 5. Omit for pages that are not about a single item. */
  score?: number
  /** Primary action. Rendered as a solid accent button, right-aligned. */
  cta?: { label: string; to: string }
  /**
   * Action group for the title row — share and back on a review page. Sits
   * level with the top of the headline, the way the same group does on a guide,
   * rather than on a row of its own below the hero.
   */
  actions?: ReactNode
  /**
   * Illustration for the hero's right column. When present the hero becomes two
   * columns on a wide viewport and the art sits beside the copy; below 760px the
   * art drops under the verdict and shrinks, because a drawing is not worth
   * pushing the headline down the page for.
   */
  media?: ReactNode
  /** Extra content between the meta row and the disclosure. */
  children?: ReactNode
  /** Hide the disclosure on pages with no affiliate links. */
  showDisclosure?: boolean
}

export function HeroBlock({
  eyebrow,
  title,
  verdict,
  meta,
  score,
  cta,
  actions,
  media,
  children,
  showDisclosure = true,
}: HeroBlockProps) {
  const hasMetaRow = Boolean(meta || score != null || cta)

  return (
    <section className={`home-hero${media ? ' home-hero--with-art' : ''}`}>
      <div className="home-hero__toprow">
        <p className="home-hero__eyebrow">{eyebrow}</p>
        {actions && <div className="home-hero__tools">{actions}</div>}
      </div>

      <div className="home-hero__copy">
        <h1 className="home-hero__title">{title}</h1>
        <p className="home-hero__verdict">{verdict}</p>

        {hasMetaRow && (
          <div className="hero-meta">
            {meta && <span className="hero-meta__text">{meta}</span>}
            {score != null && (
              <span className="hero-meta__score">
                {score.toFixed(1)}
                <em>/5</em>
              </span>
            )}
            {cta && (
              <LocaleLink className="aff-cta hero-meta__cta" to={cta.to}>
                {cta.label}
              </LocaleLink>
            )}
          </div>
        )}

        {children}

        {/*
          The disclosure belongs inside the copy column, not after it. As a
          sibling it was pushed to the bottom of the grid row, which the
          illustration sets — so on a review it sat ~100px below the verdict it
          is meant to follow, with empty space between them.
        */}
        {showDisclosure && <AffiliateDisclosure />}
      </div>

      {media}
    </section>
  )
}

/**
 * A page-level hero for an index or hub: no score, no CTA.
 *
 * Wraps `HeroBlock` so callers do not have to pass four empty props to express
 * "this page is not about one product".
 */
export function PageHero({
  eyebrow,
  title,
  lead,
}: {
  eyebrow: string
  title: string
  lead: string
}) {
  return (
    <HeroBlock eyebrow={eyebrow} title={title} verdict={lead} showDisclosure={false} />
  )
}

/** Search field used above any list. Same markup and behaviour on every page. */
export function FeedSearch({
  id,
  value,
  onChange,
  placeholder,
  label,
  resultCount,
  resultLabel,
}: {
  id: string
  value: string
  onChange: (next: string) => void
  placeholder: string
  label: string
  /** When set with `resultLabel`, a live result count is announced. */
  resultCount?: number
  resultLabel?: string
}) {
  return (
    <>
      <div className="feed-search">
        <label className="visually-hidden" htmlFor={id}>
          {label}
        </label>
        <input
          id={id}
          type="search"
          className="landing-search"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>

      {value.trim() && resultLabel && (
        <p className="aff-calc__stamp" role="status">
          {resultLabel}
          {resultCount != null ? ` (${resultCount})` : ''}
        </p>
      )}
    </>
  )
}

/**
 * One list item card, used for both reviews and guides.
 *
 * The only difference between a review tile and a guide tile is whether it has
 * a score and a CTA, so that is a prop rather than a separate component.
 */
export function ListCard({
  kind,
  title,
  summary,
  href,
  score,
  meta,
  ctaLabel,
  highlight = false,
}: {
  kind: string
  title: string
  summary: string
  href: string
  score?: number
  meta?: string
  ctaLabel?: string
  /** Faint accent wash plus a solid CTA, for the top pick. */
  highlight?: boolean
}) {
  return (
    <article
      className={`ui-card ui-card--accent${highlight ? ' ui-card--best' : ''}`}
    >
      <div className="aff-card__head">
        <span className="aff-card__kind">{kind}</span>
        {score != null && (
          <span className="aff-card__score">
            {score.toFixed(1)}
            <em>/5</em>
          </span>
        )}
      </div>
      <h3 className="aff-card__title">
        <LocaleLink to={href}>{title}</LocaleLink>
      </h3>
      {score != null && (
        <div className="rev-tile__stars">
          <StarRating score={score} size="small" />
        </div>
      )}
      <p className="aff-card__verdict">{summary}</p>
      {meta && <p className="aff-card__meta">{meta}</p>}
      {ctaLabel && (
        <LocaleLink
          to={href}
          className={highlight ? 'aff-cta' : 'aff-cta aff-cta--ghost'}
        >
          {ctaLabel}
        </LocaleLink>
      )}
    </article>
  )
}
