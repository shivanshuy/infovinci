import { useI18n } from '../i18n/I18nProvider'
import { averageSubScore, type Review } from '../data/reviews'
import { PROVIDERS_BY_SLUG } from '../data/providers'
import { LocaleLink } from './LocaleLink'
import { AffiliateLink } from '../affiliate/AffiliateLink'

/**
 * Star rating.
 *
 * Renders half-stars via a clipped overlay rather than five separate icons, and
 * always exposes the numeric value in text so the score is available without
 * relying on colour or shape.
 */
export function StarRating({
  score,
  size = 'normal',
  showValue = true,
}: {
  score: number
  size?: 'small' | 'normal'
  showValue?: boolean
}) {
  const pct = Math.max(0, Math.min(100, (score / 5) * 100))
  return (
    <span className={`ui-stars ui-stars--${size}`}>
      <span className="ui-stars__track" aria-hidden="true">
        <span className="ui-stars__fill" style={{ width: `${pct}%` }} />
      </span>
      {showValue && (
        <span className="ui-stars__value">
          {score.toFixed(1)}
          <span className="ui-stars__outof">/5</span>
        </span>
      )}
    </span>
  )
}

/** Compact score chip for cards and tables. */
export function ScoreBadge({ score }: { score: number }) {
  return (
    <span className="ui-score">
      <StarRating score={score} size="small" />
    </span>
  )
}

/**
 * Full review block.
 *
 * Shows the byline, the hours tested, and the method, because "we tested it" is
 * only a trust signal if the reader can see how much testing happened.
 */
export function ReviewBlock({
  review,
  showSummary = true,
}: {
  review: Review
  /**
   * The hero above already prints `review.summary` as its verdict, so a review
   * page passes `false` here rather than repeating the same sentence twice
   * within one screen.
   */
  showSummary?: boolean
}) {
  const { t } = useI18n()
  const provider = review.providerSlug
    ? PROVIDERS_BY_SLUG[review.providerSlug]
    : undefined

  return (
    <section className="ui-review" aria-labelledby={`review-${review.slug}`}>
      <header className="ui-review__head">
        <div>
          <h2 className="ui-review__title" id={`review-${review.slug}`}>
            {review.subject}
          </h2>
          <p className="ui-review__byline">
            {t('review.by', { author: review.author })} ·{' '}
            {t('review.reviewedOn', { date: review.reviewedOn })}
            {review.testedHours != null && (
              <> · {t('review.tested', { hours: review.testedHours })}</>
            )}
          </p>
        </div>
        <div className="ui-review__score">
          <StarRating score={review.score} />
          <span className="ui-review__scoreLabel">{t('review.overall')}</span>
        </div>
      </header>

      {showSummary && <p className="ui-review__summary">{review.summary}</p>}

      <div className="ui-review__proscons">
        <div className="ui-review__pros">
          <h3 className="ui-review__subhead">{t('review.pros')}</h3>
          <ul>
            {review.pros.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div className="ui-review__cons">
          <h3 className="ui-review__subhead">{t('review.cons')}</h3>
          <ul>
            {review.cons.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </div>

      <dl className="ui-review__scores">
        {(
          [
            ['price', t('review.score.price')],
            ['reliability', t('review.score.reliability')],
            ['docs', t('review.score.docs')],
            ['support', t('review.score.support')],
          ] as const
        ).map(([key, label]) => (
          <div className="ui-review__scoreRow" key={key}>
            <dt>{review.scoreLabels?.[key] ?? label}</dt>
            <dd>
              <StarRating score={review.scores[key]} size="small" />
            </dd>
          </div>
        ))}
        <div className="ui-review__scoreRow ui-review__scoreRow--avg">
          <dt>{t('review.score.average')}</dt>
          <dd>
            <StarRating score={averageSubScore(review)} size="small" />
          </dd>
        </div>
      </dl>

      <details className="ui-review__method">
        <summary>{t('review.method')}</summary>
        <p>{review.method}</p>
      </details>

      <div className="ui-review__actions">
        {provider && (
          <AffiliateLink provider={provider} className="aff-cta" placement="review">
            {t('common.visit')} {review.subject}
          </AffiliateLink>
        )}
        <LocaleLink className="aff-cta aff-cta--ghost" to="/about">
          {t('nav.about')}
        </LocaleLink>
      </div>
    </section>
  )
}

/** One-line review summary for a table row or card. */
export function ReviewSnippet({ review }: { review: Review }) {
  return (
    <div className="ui-reviewsnip">
      <div className="ui-reviewsnip__head">
        <span className="ui-reviewsnip__name">{review.subject}</span>
        <StarRating score={review.score} size="small" />
      </div>
      <p className="ui-reviewsnip__text">{review.summary}</p>
    </div>
  )
}
