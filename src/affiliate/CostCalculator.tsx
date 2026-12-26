import { useMemo, useState } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import {
  PROVIDERS,
  formatUsd,
  lastVerified,
  monthlyCost,
  type GpuModel,
} from '../data/providers'
import { AffiliateLink } from './AffiliateLink'

const MODELS: GpuModel[] = ['H100 SXM', 'H100 PCIe', 'A100 80GB SXM', 'A100 80GB PCIe']

/**
 * Monthly cost calculator.
 *
 * A tool like this earns links, which is the only thing that compounds for a new
 * domain. Every number comes from `data/providers.ts` — nothing is estimated.
 * All copy comes from the message catalogue.
 */
export function CostCalculator() {
  const { t } = useI18n()
  const [model, setModel] = useState<GpuModel>('H100 SXM')
  const [hoursPerDay, setHoursPerDay] = useState(8)
  const [gpuCount, setGpuCount] = useState(1)

  const rows = useMemo(() => {
    return PROVIDERS.map((provider) => {
      const price = provider.prices.find((p) => p.model === model && p.usdPerHour != null)
      if (!price || price.usdPerHour == null) return null
      const perGpuMonth = monthlyCost(price.usdPerHour, hoursPerDay)
      return {
        provider,
        usdPerHour: price.usdPerHour,
        totalMonth: perGpuMonth * gpuCount,
      }
    })
      .filter((r): r is NonNullable<typeof r> => r != null)
      .sort((a, b) => a.totalMonth - b.totalMonth)
  }, [model, hoursPerDay, gpuCount])

  const cheapest = rows[0]
  const dearest = rows[rows.length - 1]
  const savings =
    cheapest && dearest && dearest.totalMonth > cheapest.totalMonth
      ? dearest.totalMonth - cheapest.totalMonth
      : 0

  return (
    <section className="aff-calc" aria-labelledby="aff-calc-title">
      <h3 className="aff-calc__title" id="aff-calc-title">
        {t('calc.title')}
      </h3>
      <p className="aff-calc__lead">{t('calc.lead')}</p>

      <div className="aff-calc__controls">
        <label className="aff-calc__field">
          <span>{t('calc.gpu')}</span>
          <select value={model} onChange={(e) => setModel(e.target.value as GpuModel)}>
            {MODELS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>

        <label className="aff-calc__field">
          <span>{t('calc.gpus')}</span>
          <input
            type="number"
            min={1}
            max={64}
            value={gpuCount}
            onChange={(e) =>
              setGpuCount(Math.max(1, Math.min(64, Number(e.target.value) || 1)))
            }
          />
        </label>

        <label className="aff-calc__field aff-calc__field--wide">
          <span>
            {t('calc.hours')}: <b>{hoursPerDay}</b>
          </span>
          <input
            type="range"
            min={1}
            max={24}
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(Number(e.target.value))}
          />
        </label>
      </div>

      {rows.length === 0 ? (
        <p className="aff-empty">{t('common.notFound.body')}</p>
      ) : (
        <>
          <ul className="aff-calc__rows">
            {rows.map((row, i) => (
              <li key={row.provider.slug} className="aff-calc__row">
                <span className="aff-calc__rank">{i + 1}</span>
                <span className="aff-calc__name">
                  {row.provider.name}
                  <em>
                    {formatUsd(row.usdPerHour)}
                    {t('common.perGpuHour')}
                  </em>
                </span>
                <span className="aff-calc__total">
                  {formatUsd(row.totalMonth)}
                  <em>{t('common.perMonth')}</em>
                </span>
                <AffiliateLink
                  provider={row.provider}
                  className={i === 0 ? 'aff-cta' : 'aff-cta aff-cta--ghost'}
                  placement="calculator"
                >
                  {t('common.checkPrice')}
                </AffiliateLink>
              </li>
            ))}
          </ul>

          {savings > 0 && (
            <p className="aff-calc__saving">
              {t('calc.saving', {
                from: dearest.provider.name,
                to: cheapest.provider.name,
                amount: formatUsd(savings),
              })}
            </p>
          )}
        </>
      )}

      <p className="aff-calc__stamp">
        {t('common.verifiedOn', { date: lastVerified() })} {t('calc.stamp')}
      </p>
    </section>
  )
}
