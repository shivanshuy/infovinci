import { useParams } from '../routing/router'
import { AffiliateDisclosure, AffiliateLink } from '../affiliate/AffiliateLink'
import { PriceTable } from '../affiliate/PriceTable'
import { CostCalculator } from '../affiliate/CostCalculator'
import { Seo } from '../seo/Seo'
import { breadcrumbJsonLd, graph } from '../seo/jsonLd'
import { LocaleBreadcrumbs, LocaleLink } from '../ui/LocaleLink'
import {
  Badge,
  Callout,
  Card,
  EmptyState,
  Grid,
  Kicker,
  Lead,
  Page,
  PageTitle,
  Prose,
  SectionTitle,
  SpecList,
} from '../ui'
import { useI18n } from '../i18n/I18nProvider'
import { MONEY_PAGES, MONEY_PAGES_BY_PATH, moneyPagesOfKind } from '../data/moneyPages'
import {
  PROVIDERS,
  cheapestFor,
  formatUsd,
  lastVerified,
  monthlyCost,
  type GpuModel,
} from '../data/providers'

/* ————————————————————————————————————————————————
 * /products — removed.
 *
 * The page was merged into /reviews so the nav has one money hub instead of two
 * overlapping ones. `ProductsRedirect` in App.tsx forwards the old path.
 * ———————————————————————————————————————————————— */

/* ————————————————————————————————————————————————
 * /best/:slug — price-led roundup.
 * ———————————————————————————————————————————————— */

export function BestPage() {
  const { slug } = useParams()
  const { t } = useI18n()
  const page = MONEY_PAGES_BY_PATH[`/best/${slug ?? ''}`]
  const model = modelForSlug(slug ?? '')

  if (!page || !model) {
    return (
      <Page>
        <Seo
          title={t('common.notFound.title')}
          description={t('common.notFound.body')}
          path={`/best/${slug ?? ''}`}
          noIndex
        />
        <EmptyState
          title={t('common.notFound.body')}
          action={{ label: t('nav.compare'), to: '/reviews/gpu-cloud' }}
        />
      </Page>
    )
  }

  const crumbs = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.compare'), to: '/reviews/gpu-cloud' },
    { label: page.label },
  ]

  const best = cheapestFor(model)
  const rows = PROVIDERS.flatMap((provider) =>
    provider.prices
      .filter((p) => p.model === model && p.usdPerHour != null)
      .map((price) => ({ provider, price })),
  ).sort((a, b) => (a.price.usdPerHour as number) - (b.price.usdPerHour as number))

  const priciest = rows[rows.length - 1]
  const monthly = best ? monthlyCost(best.price.usdPerHour as number, 8) : 0

  return (
    <Page>
      <Seo
        title={page.title}
        description={page.description}
        path={page.path}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: page.title,
          itemListElement: rows.map((r, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: r.provider.name,
            url: `https://infovinci.com/review/${r.provider.slug}`,
          })),
        }}
      />
      <LocaleBreadcrumbs items={crumbs} />

      <Kicker>{t('common.updated', { date: page.updated })}</Kicker>
      <PageTitle>{page.title}</PageTitle>
      <Lead>{page.verdict}</Lead>

      <AffiliateDisclosure />

      {best && (
        <Callout label={t('page.best.atGlance')}>
          <p>
            <b>{best.provider.name}</b> — {formatUsd(best.price.usdPerHour as number)}
            {t('common.perHour')}
            {best.price.usdPerHourFrom != null && (
              <> (from {formatUsd(best.price.usdPerHourFrom)})</>
            )}
            . {formatUsd(monthly)} {t('common.perMonth')} at 8h/day.
            {priciest && priciest.provider.slug !== best.provider.slug && (
              <>
                {' '}
                {priciest.provider.name}{' '}
                {formatUsd(priciest.price.usdPerHour as number)}
                {t('common.perHour')}.
              </>
            )}
          </p>
        </Callout>
      )}

      <div id="compare">
        <PriceTable model={model} />
      </div>

      <SectionTitle>{t('page.best.method')}</SectionTitle>
      <Prose>{t('page.best.methodBody', { date: lastVerified() })}</Prose>

      <CostCalculator />

      <SectionTitle>{t('common.related')}</SectionTitle>
      <ul className="aff-links">
        {MONEY_PAGES.filter((p) => p.slug !== page.slug).map((p) => (
          <li key={p.slug}>
            <LocaleLink to={p.path}>{p.label}</LocaleLink>
          </li>
        ))}
      </ul>
    </Page>
  )
}

/* ————————————————————————————————————————————————
 * /vs/:pair — head to head.
 * ———————————————————————————————————————————————— */

export function VersusPage() {
  const { pair } = useParams()
  const { t } = useI18n()
  const [aSlug, bSlug] = (pair ?? '').split('-vs-')
  const a = PROVIDERS.find((p) => p.slug === aSlug)
  const b = PROVIDERS.find((p) => p.slug === bSlug)
  const page = MONEY_PAGES_BY_PATH[`/vs/${pair ?? ''}`]

  if (!a || !b) {
    return (
      <Page>
        <Seo
          title={t('common.notFound.title')}
          description={t('common.notFound.body')}
          path={`/vs/${pair ?? ''}`}
          noIndex
        />
        <EmptyState
          title={t('common.notFound.body')}
          action={{ label: t('nav.compare'), to: '/reviews/gpu-cloud' }}
        />
      </Page>
    )
  }

  const crumbs = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.compare'), to: '/reviews/gpu-cloud' },
    { label: `${a.name} vs ${b.name}` },
  ]

  const shared = a.prices
    .map((pa) => ({ pa, pb: b.prices.find((x) => x.model === pa.model) }))
    .filter((r) => r.pb && r.pa.usdPerHour != null && r.pb.usdPerHour != null)

  const aWins = shared.filter(
    (r) => (r.pa.usdPerHour as number) < (r.pb!.usdPerHour as number),
  ).length
  const bWins = shared.length - aWins
  const winner = aWins >= bWins ? a : b
  const loser = winner.slug === a.slug ? b : a

  return (
    <Page>
      <Seo
        title={page?.title ?? `${a.name} vs ${b.name}`}
        description={page?.description ?? `${a.name} vs ${b.name} compared.`}
        path={`/vs/${pair}`}
        jsonLd={graph(
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: page?.title ?? `${a.name} vs ${b.name}`,
            description: page?.description ?? `${a.name} vs ${b.name} compared.`,
          },
          breadcrumbJsonLd(crumbs),
        )}
      />
      <LocaleBreadcrumbs items={crumbs} />

      <Kicker>{t('common.verified', { date: page?.updated ?? lastVerified() })}</Kicker>
      <PageTitle>
        {a.name} vs {b.name}
      </PageTitle>
      <Lead>
        {page?.verdict ??
          `${winner.name} is cheaper on ${Math.max(aWins, bWins)} of ${shared.length} GPUs.`}
      </Lead>

      <AffiliateDisclosure />

      <div className="aff-table-wrap">
        <table className="aff-table">
          <caption className="visually-hidden">
            {t('table.caption.pair', { a: a.name, b: b.name })}
          </caption>
          <thead>
            <tr>
              <th scope="col">{t('table.gpu')}</th>
              <th scope="col">{a.name}</th>
              <th scope="col">{b.name}</th>
              <th scope="col">{t('table.cheaper')}</th>
            </tr>
          </thead>
          <tbody>
            {shared.map(({ pa, pb }) => {
              const aCheaper = (pa.usdPerHour as number) < (pb!.usdPerHour as number)
              return (
                <tr key={pa.model}>
                  <th scope="row" className="aff-cell-name">
                    <span className="aff-provider">{pa.model}</span>
                  </th>
                  <td className={`aff-cell-price${aCheaper ? ' aff-cell-price--best' : ''}`}>
                    {formatUsd(pa.usdPerHour as number)}
                  </td>
                  <td
                    className={`aff-cell-price${!aCheaper ? ' aff-cell-price--best' : ''}`}
                  >
                    {formatUsd(pb!.usdPerHour as number)}
                  </td>
                  <td className="aff-cell-bestfor">{aCheaper ? a.name : b.name}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <SectionTitle>{t('page.best.pickIf', { name: winner.name })}</SectionTitle>
      <Prose>{winner.positioning}</Prose>

      <SectionTitle>{t('page.best.pickIf', { name: loser.name })}</SectionTitle>
      <Prose>{loser.positioning}</Prose>

      <Grid min="16rem">
        {[a, b].map((p) => (
          <Card key={p.slug} as="section">
            <h3 className="aff-h3">
              {p.name} {p.slug === winner.slug && <Badge tone="accent">{t('table.cheaper')}</Badge>}
            </h3>
            <SpecList
              items={[
                { label: t('spec.bestFor'), value: p.bestFor },
                { label: t('spec.billing'), value: p.billing },
                { label: t('spec.regions'), value: p.regions },
                { label: t('spec.freeTier'), value: p.freeTier ?? t('spec.noneListed') },
                { label: t('spec.pricesRead'), value: p.verifiedOn },
              ]}
            />
            <AffiliateLink provider={p} className="aff-cta" placement="versus-card">
              {t('common.visit')} {p.name}
            </AffiliateLink>
          </Card>
        ))}
      </Grid>

      <SectionTitle>{t('page.best.otherComparisons')}</SectionTitle>
      <ul className="aff-links">
        {moneyPagesOfKind('versus')
          .filter((p) => p.path !== `/vs/${pair}`)
          .map((p) => (
            <li key={p.slug}>
              <LocaleLink to={p.path}>{p.label}</LocaleLink>
            </li>
          ))}
        <li>
          <LocaleLink to="/reviews">{t('home.allProviders')}</LocaleLink>
        </li>
      </ul>
    </Page>
  )
}

/* ————————————————————————————————————————————————
 * /guides/:slug — calculator-led explainer.
 * ———————————————————————————————————————————————— */

export function GuidePage() {
  const { slug } = useParams()
  const { t } = useI18n()
  const page = MONEY_PAGES_BY_PATH[`/guides/${slug ?? ''}`]

  if (!page) {
    return (
      <Page>
        <Seo
          title={t('common.notFound.title')}
          description={t('common.notFound.body')}
          path={`/guides/${slug ?? ''}`}
          noIndex
        />
        <EmptyState
          title={t('common.notFound.body')}
          action={{ label: t('nav.compare'), to: '/reviews/gpu-cloud' }}
        />
      </Page>
    )
  }

  const crumbs = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.compare'), to: '/reviews/gpu-cloud' },
    { label: page.label },
  ]

  return (
    <Page>
      <Seo title={page.title} description={page.description} path={page.path} />
      <LocaleBreadcrumbs items={crumbs} />

      <Kicker>{t('common.updated', { date: page.updated })}</Kicker>
      <PageTitle>{page.title}</PageTitle>
      <Lead>{page.verdict}</Lead>

      <AffiliateDisclosure />
      <CostCalculator />

      <SectionTitle>{t('page.guide.hiddenCosts')}</SectionTitle>
      <ul className="aff-bullets">
        <li>
          <b>Idle time.</b> Pods bill while they sit idle. Serverless workers that scale to
          zero do not, which is why a higher hourly rate can be cheaper below about 12 busy
          hours a day.
        </li>
        <li>
          <b>Storage.</b> Billed separately from compute, and it keeps charging after the
          GPU stops.
        </li>
        <li>
          <b>Egress.</b> Some providers charge to move data out; others advertise no egress
          fees.
        </li>
      </ul>

      <SectionTitle>{t('page.guide.worked')}</SectionTitle>
      <Prose>
        An H100 SXM at $2.67/hr for 8 hours a day is{' '}
        <b>{formatUsd(monthlyCost(2.67, 8))}</b> a month. The same GPU on demand 24/7 is{' '}
        <b>{formatUsd(monthlyCost(2.67, 24))}</b>.
      </Prose>

      <SectionTitle>{t('common.related')}</SectionTitle>
      <ul className="aff-links">
        {MONEY_PAGES.filter((p) => p.slug !== page.slug).map((p) => (
          <li key={p.slug}>
            <LocaleLink to={p.path}>{p.label}</LocaleLink>
          </li>
        ))}
      </ul>
    </Page>
  )
}

/* —— helpers —— */

function modelForSlug(slug: string): GpuModel | null {
  const map: Record<string, GpuModel> = {
    'cheapest-h100-per-hour': 'H100 SXM',
    'cheapest-h100-sxm-per-hour': 'H100 SXM',
    'cheapest-h100-pcie-per-hour': 'H100 PCIe',
    'cheapest-a100-80gb-sxm-per-hour': 'A100 80GB SXM',
    'cheapest-a100-80gb-pcie-per-hour': 'A100 80GB PCIe',
  }
  return map[slug] ?? null
}
