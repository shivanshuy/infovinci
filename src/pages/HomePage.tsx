import { useMemo } from 'react'
import { AffiliateLink } from '../affiliate/AffiliateLink'
import { PriceTable } from '../affiliate/PriceTable'
import { CostCalculator } from '../affiliate/CostCalculator'
import { Seo } from '../seo/Seo'
import { websiteJsonLd } from '../seo/jsonLd'
import { LocaleLink } from '../ui/LocaleLink'
import { StarRating } from '../ui/Review'
import {
  Card,
  Grid,
  Page,
  Prose,
  SectionTitle,
} from '../ui'
import { useI18n } from '../i18n/I18nProvider'
import { MONEY_PAGES } from '../data/moneyPages'
import { hasAffiliatePrograms } from '../data/providers'
import { REVIEWS, reviewsByScore } from '../data/reviews'
import { categoryForGuide } from '../data/guideCategories'
import {
  PROVIDERS,
  cheapestFor,
  formatUsd,
  lastVerified,
  type GpuModel,
} from '../data/providers'
import { staticPostsWithIds } from '../blog/posts'

/**
 * Home page.
 *
 * Layout stays `.landing__shell`: widgets on the left, reading column on the
 * right. The first screen answers three questions an affiliate visitor has:
 * what is cheapest, which review to read, and where the guides live.
 */

const HERO_MODELS: GpuModel[] = ['H100 SXM', 'A100 80GB SXM', 'H100 PCIe']

const BEST_PATH: Partial<Record<GpuModel, string>> = {
  'H100 SXM': '/best/cheapest-h100-per-hour',
  'A100 80GB SXM': '/best/cheapest-a100-80gb-sxm-per-hour',
  'H100 PCIe': '/best/cheapest-h100-pcie-per-hour',
}

const USE_CASES = [
  { id: 'cheapest', key: 'home.use.cheapest' as const },
  { id: 'training', key: 'home.use.training' as const },
  { id: 'inference', key: 'home.use.inference' as const },
  { id: 'beginners', key: 'home.use.beginners' as const },
]

export function HomePage() {
  const { t } = useI18n()

  return (
    <Page>
      <Seo
        title={t('home.title')}
        description={t('home.heroLead')}
        path="/"
        jsonLd={websiteJsonLd()}
      />

      <div className="landing">
        <div className="landing__shell">
          <Sidebar />

          <div className="landing__feed">
            <Hero />
            <TrustStrip />
            <FeaturedReviews />
            <div className="home-section" id="compare">
              <SectionTitle>{t('home.ctaCompare')}</SectionTitle>
              <PriceTable model="H100 SXM" />
            </div>
            <CostCalculator />
            <BuyingGuides />
            <RecentGuides />
          </div>
        </div>
      </div>
    </Page>
  )
}

function Hero() {
  const { t } = useI18n()
  const best = cheapestFor('H100 SXM')
  const priciest = PROVIDERS.flatMap((p) =>
    p.prices
      .filter((x) => x.model === 'H100 SXM' && x.usdPerHour != null)
      .map((x) => ({ provider: p, price: x })),
  ).sort((a, b) => (b.price.usdPerHour as number) - (a.price.usdPerHour as number))[0]

  const saving =
    best && priciest
      ? (priciest.price.usdPerHour as number) - (best.price.usdPerHour as number)
      : 0

  return (
    <section className="home-hero" aria-labelledby="home-verdict">
      <p className="home-hero__eyebrow">
        {t('home.kicker')} · {t('common.verified', { date: lastVerified() })}
      </p>
      <h1 className="home-hero__title" id="home-verdict">
        {t('home.heroTitle')}
      </h1>
      <p className="home-hero__verdict">{t('home.heroLead')}</p>
      {best && (
        <div className="home-hero__spot">
          <div>
            <span className="home-hero__spot-label">{t('home.heroSpotLabel')}</span>
            <span className="home-hero__spot-value">
              {formatUsd(best.price.usdPerHour as number)}
              <em>{t('common.perHour')}</em>
            </span>
          </div>
          <p className="home-hero__spot-meta">
            {t('home.heroSpotMeta', { name: best.provider.name })}
            {saving > 0 && priciest && (
              <>
                {' '}
                {t('home.verdictGap', {
                  name: priciest.provider.name,
                  amount: formatUsd(saving),
                })}
              </>
            )}
          </p>
        </div>
      )}

      <div className="home-hero__chips">
        {HERO_MODELS.map((model) => {
          const pick = cheapestFor(model)
          const path = BEST_PATH[model]
          if (!pick || !path) return null
          return (
            <LocaleLink key={model} to={path}>
              {model} · {pick.provider.name}{' '}
              {formatUsd(pick.price.usdPerHour as number)}
              {t('common.perHour')}
            </LocaleLink>
          )
        })}
      </div>

      <div className="home-hero__actions">
        <LocaleLink className="aff-cta" to="/reviews/gpu-cloud">
          {t('home.ctaCompare')}
        </LocaleLink>
        <LocaleLink className="aff-cta aff-cta--ghost" to="/reviews">
          {t('home.ctaReviews')}
        </LocaleLink>
        <LocaleLink className="aff-cta aff-cta--ghost" to="/posts">
          {t('home.ctaGuides')}
        </LocaleLink>
      </div>
    </section>
  )
}

function Sidebar() {
  const { t } = useI18n()

  const picks = useMemo(
    () =>
      HERO_MODELS.map((model) => {
        const best = cheapestFor(model)
        return best ? { ...best, model } : null
      }).filter((x): x is NonNullable<typeof x> => x != null),
    [],
  )

  const recentReviews = useMemo(
    () => [...REVIEWS].sort((a, b) => b.reviewedOn.localeCompare(a.reviewedOn)),
    [],
  )

  return (
    <aside className="landing__sidebar">
      <section className="landing-widget">
        <h2 className="landing-widget__title">
          <span className="landing-widget__title-icon" aria-hidden />
          {t('home.chooseTitle')}
        </h2>
        <p className="landing-widget__text">{t('home.chooseLead')}</p>
        <ul className="home-uses">
          {USE_CASES.map((item) => (
            <li key={item.id}>
              <LocaleLink to={`/reviews/gpu-cloud?use=${item.id}`}>
                {t(item.key)}
              </LocaleLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="landing-widget">
        <h2 className="landing-widget__title">
          <span className="landing-widget__title-icon" aria-hidden />
          {t('home.topPicks')}
        </h2>
        <ul className="home-picks">
          {picks.map((pick) => (
            <li key={pick.model} className="home-picks__row">
              <span className="home-picks__model">{pick.model}</span>
              <em className="home-picks__price">
                {formatUsd(pick.price.usdPerHour as number)}
                {t('common.perHour')}
              </em>
              <b className="home-picks__name">{pick.provider.name}</b>
              <AffiliateLink
                provider={pick.provider}
                className="home-picks__cta"
                placement={`sidebar-${pick.model}`}
              >
                {t('common.checkPrice')}
              </AffiliateLink>
            </li>
          ))}
        </ul>
      </section>

      <section className="landing-widget">
        <h2 className="landing-widget__title">
          <span className="landing-widget__title-icon" aria-hidden />
          {t('review.latest')}
        </h2>
        <ul className="home-providers">
          {recentReviews.map((r) => (
            <li key={r.slug} className="home-providers__row">
              <LocaleLink to={`/review/${r.slug}`} className="home-providers__name">
                {r.subject}
              </LocaleLink>
              <span className="home-providers__best">
                {r.score.toFixed(1)} / 5
                {r.testedHours != null
                  ? ` · ${t('review.tested', { hours: r.testedHours })}`
                  : ''}
              </span>
            </li>
          ))}
        </ul>
        <LocaleLink className="landing-widget__btn" to="/reviews">
          {t('review.allReviews')}
        </LocaleLink>
      </section>
    </aside>
  )
}

function TrustStrip() {
  const { t } = useI18n()
  const hours = REVIEWS.reduce((sum, review) => sum + (review.testedHours ?? 0), 0)

  return (
    <section className="home-trust" aria-label={t('home.trust.independent')}>
      <div className="home-trust__item">
        <span className="home-trust__value">{lastVerified()}</span>
        <span className="home-trust__label">{t('home.trust.verified')}</span>
      </div>
      <div className="home-trust__item">
        <span className="home-trust__value">{PROVIDERS.length}</span>
        <span className="home-trust__label">{t('home.trust.providers')}</span>
      </div>
      <div className="home-trust__item">
        <span className="home-trust__value">{hours}</span>
        <span className="home-trust__label">{t('home.trust.hours')}</span>
      </div>
      <div className="home-trust__item">
        <span className="home-trust__value">{t('home.trust.handsOn')}</span>
        <span className="home-trust__label">{t('home.trust.independent')}</span>
      </div>
    </section>
  )
}

function FeaturedReviews() {
  const { t } = useI18n()
  const reviews = useMemo(() => reviewsByScore(), [])

  return (
    <section className="home-section">
      <SectionTitle>{t('home.featuredReviews')}</SectionTitle>
      <Grid min="16rem">
        {reviews.map((review, i) => (
          <Card key={review.slug} as="section" className={i === 0 ? 'ui-card--best' : undefined}>
            <div className="aff-card__head">
              <span className="aff-card__rank">{String(i + 1).padStart(2, '0')}</span>
              <span className="aff-card__score">
                {review.score.toFixed(1)}
                <em>/5</em>
              </span>
            </div>
            <h3 className="aff-card__title">
              <LocaleLink to={`/review/${review.slug}`}>{review.subject}</LocaleLink>
            </h3>
            <div className="rev-tile__stars">
              <StarRating score={review.score} size="small" />
            </div>
            <p className="aff-card__verdict">{review.summary}</p>
            <p className="aff-card__meta">
              {review.testedHours != null
                ? t('review.tested', { hours: review.testedHours })
                : t('review.untested')}
            </p>
            <LocaleLink
              to={`/review/${review.slug}`}
              className={i === 0 ? 'aff-cta' : 'aff-cta aff-cta--ghost'}
            >
              {t('review.readFull')}
            </LocaleLink>
          </Card>
        ))}
      </Grid>
    </section>
  )
}

function BuyingGuides() {
  const { t } = useI18n()
  return (
    <section className="home-section" id="start">
      <SectionTitle>{t('home.buyingGuides')}</SectionTitle>
      <Grid min="16rem">
        {MONEY_PAGES.map((p) => (
          <Card key={p.slug} as="section">
            <span className="aff-card__kind">{t(`kind.${p.kind}` as const)}</span>
            <h3 className="aff-card__title">
              <LocaleLink to={p.path}>{p.label}</LocaleLink>
            </h3>
            <p className="aff-card__verdict">{p.verdict}</p>
            <LocaleLink to={p.path} className="aff-cta aff-cta--ghost">
              {t('home.openGuide')}
            </LocaleLink>
          </Card>
        ))}
      </Grid>
    </section>
  )
}

function RecentGuides() {
  const { t } = useI18n()
  const posts = useMemo(() => staticPostsWithIds().slice(0, 6), [])

  return (
    <section className="home-section">
      <SectionTitle>{t('home.fromLearn')}</SectionTitle>
      <Prose>{t('home.learnLead')}</Prose>
      <Grid min="15rem">
        {posts.map((post) => {
          const cat = categoryForGuide(post.slug)
          return (
            <Card key={post.slug} accent={false} as="section">
              <span className="aff-card__kind">{cat?.label ?? post.category}</span>
              <h3 className="aff-card__title">
                <LocaleLink to={`/post/${post.slug}`}>{post.title}</LocaleLink>
              </h3>
              <p className="aff-card__verdict">{post.summary}</p>
              <LocaleLink to={`/post/${post.slug}`} className="aff-cta aff-cta--ghost">
                {t('guides.readFull')}
              </LocaleLink>
            </Card>
          )
        })}
      </Grid>
      <LocaleLink className="aff-cta aff-cta--ghost" to="/posts">
        {t('home.allGuides')}
      </LocaleLink>
    </section>
  )
}

export function SiteFooter() {
  const { t } = useI18n()
  return (
    <footer className="landing-footer">
      <div className="landing-footer__cols">
        <div>
          <div className="landing-footer__col-title">{t('footer.compare')}</div>
          <ul className="landing-footer__links">
            {MONEY_PAGES.map((p) => (
              <li key={p.slug}>
                <LocaleLink to={p.path}>{p.label}</LocaleLink>
              </li>
            ))}
            <li>
              <LocaleLink to="/reviews/gpu-cloud">{t('nav.compare')}</LocaleLink>
            </li>
          </ul>
        </div>
        <div>
          <div className="landing-footer__col-title">{t('footer.learn')}</div>
          <ul className="landing-footer__links">
            <li>
              <LocaleLink to="/posts">{t('nav.learn')}</LocaleLink>
            </li>
            <li>
              <LocaleLink to="/reviews">{t('review.reviews')}</LocaleLink>
            </li>
            <li>
              <LocaleLink to="/guides/gpu-cloud-cost">{t('page.guide.worked')}</LocaleLink>
            </li>
          </ul>
        </div>
        <div>
          <div className="landing-footer__col-title">{t('footer.about')}</div>
          <ul className="landing-footer__links">
            <li>
              <LocaleLink to="/about">{t('nav.about')}</LocaleLink>
            </li>
            {hasAffiliatePrograms() && (
              <li>
                <LocaleLink to="/disclosure">{t('disclosure.title')}</LocaleLink>
              </li>
            )}
          </ul>
        </div>
        <div>
          <div className="landing-footer__col-title">Infovinci</div>
          <p className="landing-footer__blurb">{t('footer.blurb')}</p>
        </div>
      </div>
      <div className="landing-footer__copy">
        © {new Date().getFullYear()} Infovinci ·{' '}
        {t('footer.updated', { date: lastVerified() })}
      </div>
    </footer>
  )
}
