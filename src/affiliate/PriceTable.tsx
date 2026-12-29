import { AffiliateLink } from '../affiliate/AffiliateLink'
import { useI18n } from '../i18n/I18nProvider'
import { StarRating } from '../ui/Review'
import { REVIEWS_BY_PROVIDER } from '../data/reviews'
import { LocaleLink } from '../ui/LocaleLink'
import {
  PROVIDERS,
  cheapestFor,
  formatUsd,
  type GpuModel,
  type Provider,
} from '../data/providers'

type PriceTableProps = {
  /** Restrict to one GPU model. Omit for the full catalog. */
  model?: GpuModel
  /** Show the full price grid instead of one row per provider. */
  variant?: 'per-model' | 'grid'
}

function providerPriceFor(provider: Provider, model: GpuModel) {
  return provider.prices.find((p) => p.model === model)
}

/**
 * Price comparison table.
 *
 * Both variants render from `PROVIDERS`, so adding a provider or price in
 * `data/providers.ts` updates every table on the site. Column headers come from
 * the message catalogue, so the table translates without touching this file.
 */
export function PriceTable({ model, variant = 'per-model' }: PriceTableProps) {
  return variant === 'grid' ? <PriceGrid model={model} /> : <PriceByModel model={model} />
}

function PriceByModel({ model }: { model?: GpuModel }) {
  const { t } = useI18n()
  const target = model ?? 'H100 SXM'
  const best = cheapestFor(target)
  /*
   * The score column only earns its place when at least one provider has been
   * reviewed. With none, every cell reads "None listed" — a whole column of
   * nothing, which looks like missing data rather than an honest absence.
   */
  const hasReviews = PROVIDERS.some((p) => REVIEWS_BY_PROVIDER[p.slug])

  const rows = PROVIDERS.map((provider) => ({
    provider,
    price: providerPriceFor(provider, target),
  }))
    .filter((r) => r.price && r.price.usdPerHour != null)
    .sort((a, b) => (a.price!.usdPerHour as number) - (b.price!.usdPerHour as number))

  if (rows.length === 0) {
    return <p className="aff-empty">{t('common.notFound.body')}</p>
  }

  return (
    <div className="aff-table-wrap">
      <table className="aff-table">
        <caption className="visually-hidden">
          {t('table.caption.hour', { model: target })}
        </caption>
        <thead>
          <tr>
            <th scope="col">{t('table.provider')}</th>
            <th scope="col">{t('table.bestFor')}</th>
            {hasReviews && <th scope="col">{t('review.reviews')}</th>}
            <th scope="col">
              {target} {t('common.perHour')}
            </th>
            <th scope="col">{t('table.billing')}</th>
            <th scope="col">
              <span className="visually-hidden">{t('common.checkPrice')}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({ provider, price }) => {
            const isBest = best?.provider.slug === provider.slug
            return (
              <tr key={provider.slug} className={isBest ? 'aff-row--best' : undefined}>
                <th scope="row" className="aff-cell-name">
                  <span className="aff-provider">{provider.name}</span>
                  {isBest && (
                    <span className="aff-badge aff-badge--best">
                      {t('table.cheapest')}
                    </span>
                  )}
                  {provider.freeTier && (
                    <span className="aff-badge">{provider.freeTier}</span>
                  )}
                  <span className="aff-cell-note">{provider.positioning}</span>
                </th>
                <td className="aff-cell-bestfor">{provider.bestFor}</td>
                {hasReviews && (
                  <td className="aff-cell-score">
                    {REVIEWS_BY_PROVIDER[provider.slug] ? (
                      <LocaleLink
                        to={`/review/${REVIEWS_BY_PROVIDER[provider.slug].slug}`}
                        className="aff-cell-score__link"
                        aria-label={`${provider.name} — ${t('review.readFull')}`}
                      >
                        <StarRating
                          score={REVIEWS_BY_PROVIDER[provider.slug].score}
                          size="small"
                        />
                      </LocaleLink>
                    ) : (
                      <span className="aff-cell-score__none">{t('spec.noneListed')}</span>
                    )}
                  </td>
                )}
                <td className="aff-cell-price" data-label={`${target} ${t('common.perHour')}`}>
                  <b>{formatUsd(price!.usdPerHour as number)}</b>
                  {price!.usdPerHourFrom != null && (
                    <em>from {formatUsd(price!.usdPerHourFrom)}</em>
                  )}
                </td>
                <td className="aff-cell-billing">{provider.billing}</td>
                <td className="aff-cell-cta">
                  <AffiliateLink
                    provider={provider}
                    className={isBest ? 'aff-cta' : 'aff-cta aff-cta--ghost'}
                    placement={`table-${target}`}
                  >
                    {t('common.checkPrice')}
                  </AffiliateLink>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}

function PriceGrid({ model }: { model?: GpuModel }) {
  const { t } = useI18n()
  const models: GpuModel[] = model
    ? [model]
    : ['H100 SXM', 'H100 PCIe', 'A100 80GB SXM', 'A100 80GB PCIe']

  return (
    <div className="aff-table-wrap">
      <table className="aff-table aff-table--grid">
        <caption className="visually-hidden">{t('table.caption.grid')}</caption>
        <thead>
          <tr>
            <th scope="col">{t('table.provider')}</th>
            {models.map((m) => (
              <th scope="col" key={m}>
                {m}
              </th>
            ))}
            <th scope="col">
              <span className="visually-hidden">{t('common.visit')}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {PROVIDERS.map((provider) => (
            <tr key={provider.slug}>
              <th scope="row" className="aff-cell-name">
                <span className="aff-provider">{provider.name}</span>
                <span className="aff-cell-note">{provider.bestFor}</span>
              </th>
              {models.map((m) => {
                const price = providerPriceFor(provider, m)
                const best = cheapestFor(m)
                const isBest = best?.provider.slug === provider.slug
                return (
                  <td
                    key={m}
                    className={`aff-cell-price${isBest ? ' aff-cell-price--best' : ''}`}
                  >
                    {price?.usdPerHour != null ? formatUsd(price.usdPerHour) : '—'}
                  </td>
                )
              })}
              <td className="aff-cell-cta">
                <AffiliateLink provider={provider} className="aff-cta aff-cta--ghost">
                  {t('common.visit')}
                </AffiliateLink>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
