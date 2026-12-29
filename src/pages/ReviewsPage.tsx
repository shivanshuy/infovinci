import { useMemo } from 'react'
import { useParams, useSearchParams } from '../routing/router'
import { Seo } from '../seo/Seo'
import { LocaleLink, LocaleBreadcrumbs } from '../ui/LocaleLink'
import { ReviewBlock, StarRating } from '../ui/Review'
import { PriceTable } from '../affiliate/PriceTable'
import { CostCalculator } from '../affiliate/CostCalculator'
import { AffiliateLink } from '../affiliate/AffiliateLink'
import { FeatureBlock, PanelGroup, PanelList } from '../ui/SplitLayout'
import { PickScene, reviewCategoryScene } from '../ui/playful'
import { HeroBlock, FeedSearch } from '../ui/HeroBlock'
import { CategoryFilter } from '../ui/CategoryFilter'
import { SITE_URL } from '../seo/Seo'
import { breadcrumbJsonLd, graph, reviewJsonLd } from '../seo/jsonLd'
import {
  Card,
  Callout,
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
import { NoResults } from '../ui/Feedback'
import {
  REVIEW_CATEGORIES_BY_ID,
  isReviewCategoryId,
} from '../data/reviewCategories'
import {
  REVIEWS,
  REVIEWS_BY_SLUG,
  REVIEW_USE_CASES_BY_ID,
  activeUseCases,
  averageSubScore,
  lastReviewed,
  populatedCategories,
  reviewsByScore,
  reviewsInCategory,
  type Review,
  type ReviewUseCaseId,
} from '../data/reviews'
import { seoFrom } from '../content/seo'
import { sectionId } from '../content/seo'
import { GuideBlocks } from '../article/GuideBlocks'
import { ShareBar, OfferBox, RelatedLinks, BackButton } from '../ui/Engage'
import { getPostBySlug } from '../blog/posts'
import { PROVIDERS_BY_SLUG, lastVerified } from '../data/providers'

/**
 * Review architecture.
 *
 *   /reviews          → index: left panel for categories, right pane for content
 *   /reviews/:category→ every review in one category
 *   /review/:slug     → a single review, its own rankable URL
 *
 * The index keeps navigation and content in separate panes. Categories never
 * appear inside the content column, and content never appears inside the panel —
 * mixing the two was what made the previous version hard to scan.
 */

/* ————————————————————————————————————————————————
 * /reviews — the index.
 * ———————————————————————————————————————————————— */

export function ReviewsPage() {
  const { t } = useI18n()
  const [params, setParams] = useSearchParams()

  const rawCat = params.get('category')
  const activeCat = isReviewCategoryId(rawCat) ? rawCat : null

  // Use-case filter — lives in the left panel alongside categories, not in the
  // content column. `use` is a separate axis from `category`: a category says
  // what kind of product it is, a use case says what you are trying to do.
  const rawUse = params.get('use')
  const activeUse =
    rawUse && rawUse in REVIEW_USE_CASES_BY_ID ? (rawUse as ReviewUseCaseId) : null

  const query = params.get('q') ?? ''

  const live = populatedCategories()

  // The top band shows the newest review in view, not a general intro.
  const featuredPool = activeCat ? reviewsInCategory(activeCat) : REVIEWS
  const featured = [...featuredPool].sort((a, b) =>
    b.reviewedOn.localeCompare(a.reviewedOn),
  )[0]

  // Everything narrowed by the active category and use case.
  const pool = useMemo(() => {
    let items = activeCat ? reviewsInCategory(activeCat) : reviewsByScore()
    if (activeUse) items = items.filter((r) => r.useCases.includes(activeUse))
    const q = query.trim().toLowerCase()
    if (q) {
      items = items.filter(
        (r) =>
          r.subject.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q),
      )
    }
    return items
  }, [activeCat, activeUse, query])

  function updateQuery(next: string) {
    const nextParams = new URLSearchParams(params)
    if (next.trim()) nextParams.set('q', next)
    else nextParams.delete('q')
    setParams(nextParams, { replace: true })
  }

  return (
    <Page>
      <Seo
        title={t('page.reviews.title')}
        description={t('page.reviews.lead')}
        path="/reviews"
        noIndex={Boolean(query.trim() || activeCat || activeUse)}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: t('page.reviews.title'),
          hasPart: live.map((c) => ({ '@type': 'CollectionPage', name: c.label })),
        }}
      />

      <div className="landing">
        <div className="landing__shell">
          <aside className="landing__sidebar">
            <PanelGroup title={t('category.filter')}>
              <PanelList
                items={[
                  {
                    id: 'all',
                    label: t('category.all'),
                    count: REVIEWS.length,
                    active: activeCat === null,
                    href: '/reviews',
                  },
                  ...live.map((cat) => ({
                    id: cat.id,
                    label: cat.label,
                    count: reviewsInCategory(cat.id).length,
                    active: activeCat === cat.id,
                    href: `/reviews/${cat.id}`,
                  })),
                ]}
              />
            </PanelGroup>

          </aside>

          <div className="landing__feed">
            <section className="play-guide-hero" aria-labelledby="reviews-title">
              <div className="play-guide-hero__copy">
                <p className="play-hero__eyebrow">
                  {featured
                    ? `${t('listing.latestReview')} · ${t('common.reviewed', { date: featured.reviewedOn })}`
                    : t('common.reviewed', { date: lastReviewed() })}
                </p>
                <h1 className="play-guide-hero__title" id="reviews-title">
                  {featured ? (
                    <LocaleLink to={`/review/${featured.slug}`}>
                      {featured.headline ?? featured.subject}
                    </LocaleLink>
                  ) : (
                    t('page.reviews.title')
                  )}
                </h1>
                <p className="play-guide-hero__lead">
                  {featured ? featured.summary : t('page.reviews.lead')}
                </p>
              </div>
              <div className="play-guide-hero__art">
                {featured ? (
                  (() => {
                    const Scene = reviewCategoryScene(featured.category)
                    return <Scene className="play-art play-art--guide-hero" />
                  })()
                ) : (
                  <PickScene className="play-art play-art--guide-hero" />
                )}
              </div>
            </section>

            <section className="feed-section">
            <SectionTitle>
              {activeCat
                ? t('review.allInCategory', {
                    label: REVIEW_CATEGORIES_BY_ID[activeCat].label,
                  })
                : t('review.allReviews')}
            </SectionTitle>

            <FeedSearch
              id="reviews-q"
              value={query}
              onChange={updateQuery}
              placeholder={t('review.searchPlaceholder')}
              label={t('review.search')}
              resultCount={pool.length}
              resultLabel={query.trim() ? t('guides.resultsLabel') : undefined}
            />

            {/* Category filter row. Mirrors the left panel so a reader can
                filter from either place. The use-case axis lives on the category
                hub, where the reader is choosing between products.
                Each category has a real page, so the chip links to it directly
                instead of to `?category=…`: a query string is not a page as far
                as a crawler is concerned, and the hub pages need those links. */}
            <CategoryFilter
              chips={live.map((cat) => ({
                id: cat.id,
                label: cat.label,
                count: reviewsInCategory(cat.id).length,
              }))}
              activeId={activeCat}
              basePath="/reviews"
              allLabel={t('category.all')}
              hrefFor={(id) => (id ? `/reviews/${id}` : '/reviews')}
            />

            {pool.length === 0 ? (
              query.trim() ? (
                <NoResults query={query.trim()} onClear={() => updateQuery('')} />
              ) : (
                <Prose>{t('category.empty')}</Prose>
              )
            ) : (
              <Grid min="15rem">
                {pool.map((r) => (
                  <ReviewTile key={r.slug} review={r} />
                ))}
              </Grid>
            )}
            </section>

            {activeCat && (
              <LocaleLink
                className="aff-cta aff-cta--ghost"
                to={`/reviews/${activeCat}`}
              >
                {t('review.openCategory', {
                  label: REVIEW_CATEGORIES_BY_ID[activeCat].label,
                })}
              </LocaleLink>
            )}
          </div>
        </div>
      </div>
    </Page>
  )
}

/** One review as a tile: category, score, name, verdict, what we tested. */
function ReviewTile({ review, rank }: { review: Review; rank?: number }) {
  const { t } = useI18n()
  const cat = REVIEW_CATEGORIES_BY_ID[review.category]
  const isTop = rank === 0

  return (
    <Card as="section" accent={false} className={`play-review${isTop ? ' ui-card--best' : ''}`}>
      <div className={`play-review__art play-review__art--${review.category}`}>
        {(() => {
          const Scene = reviewCategoryScene(review.category)
          return <Scene className="play-art play-art--review" />
        })()}
      </div>
      <div className="aff-card__head">
        {rank != null ? (
          <span className="aff-card__rank">{String(rank + 1).padStart(2, '0')}</span>
        ) : (
          <span className="aff-card__kind">{cat?.label ?? cat?.kicker}</span>
        )}
      </div>
      <h3 className="aff-card__title">
        <LocaleLink to={`/review/${review.slug}`}>
          {review.headline ?? review.subject}
        </LocaleLink>
      </h3>
      <div className="rev-tile__stars">
        <StarRating score={review.score} size="small" />
      </div>
      <p className="aff-card__verdict">{review.summary}</p>
      <p className="aff-card__meta">
        {review.testedHours != null
          ? t('review.tested', { hours: review.testedHours })
          : t('review.reviewedOn', { date: review.reviewedOn })}
      </p>
      <LocaleLink
        to={`/review/${review.slug}`}
        className="aff-cta aff-cta--ghost"
      >
        {t('review.readFull')}
      </LocaleLink>
    </Card>
  )
}

/* ————————————————————————————————————————————————
 * /reviews/:category — one category hub.
 * ———————————————————————————————————————————————— */

export function ReviewCategoryPage() {
  const { category } = useParams()
  const { t } = useI18n()
  const [params, setParams] = useSearchParams()

  const rawUse = params.get('use')
  const activeUse =
    rawUse && rawUse in REVIEW_USE_CASES_BY_ID ? (rawUse as ReviewUseCaseId) : null
  const query = params.get('q') ?? ''

  if (!isReviewCategoryId(category)) {
    return (
      <Page>
        <Seo
          title={t('common.notFound.title')}
          description={t('common.notFound.body')}
          path={`/reviews/${category ?? ''}`}
          noIndex
        />
        <Kicker>404</Kicker>
        <PageTitle>{t('common.notFound.title')}</PageTitle>
        <Lead>{t('common.notFound.body')}</Lead>
        <LocaleLink className="aff-cta" to="/reviews">
          {t('review.reviews')}
        </LocaleLink>
      </Page>
    )
  }

  const meta = REVIEW_CATEGORIES_BY_ID[category]

  // Products in this category, narrowed by the use-case filter and search.
  const inCategory = reviewsInCategory(category)
  let filtered = activeUse
    ? inCategory.filter((r) => r.useCases.includes(activeUse))
    : inCategory
  const q = query.trim().toLowerCase()
  if (q) {
    filtered = filtered.filter(
      (r) => r.subject.toLowerCase().includes(q) || r.summary.toLowerCase().includes(q),
    )
  }

  // Hero: the top pick in this category. The full list below still shows every
  // product, so the hero highlights rather than removes.
  const feature = filtered[0] ?? null
  const rest = filtered

  // Only show use cases that actually occur in this category.
  const useCasesHere = activeUseCases().filter((c) =>
    inCategory.some((r) => r.useCases.includes(c.id)),
  )

  function setParam(key: 'use', value: string | null) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  function updateQuery(next: string) {
    const nextParams = new URLSearchParams(params)
    if (next.trim()) nextParams.set('q', next)
    else nextParams.delete('q')
    setParams(nextParams, { replace: true })
  }

  const crumbs = [
    { label: t('nav.home'), to: '/' },
    { label: t('review.reviews'), to: '/reviews' },
    { label: meta.label },
  ]

  return (
    <Page>
      <Seo
        title={`${meta.label} — ${t('review.reviews')}`}
        description={meta.blurb}
        path={`/reviews/${category}`}
        noIndex={inCategory.length === 0 || Boolean(query.trim() || activeUse)}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: meta.label,
          itemListElement: filtered.map((r, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: r.subject,
            url: `https://infovinci.com/review/${r.slug}`,
          })),
        }}
      />
      <LocaleBreadcrumbs items={crumbs} />

      <div className="landing">
        <div className="landing__shell">
          <aside className="landing__sidebar">
            {/*
              Only render the products panel when the category has reviews. GPU
              cloud has none — its page is the price comparison — and an empty
              bordered panel under a "Products" heading reads as a broken page.
            */}
            {inCategory.length > 0 && (
              <PanelGroup title={t('review.products')}>
                <PanelList
                  items={inCategory.map((r) => ({
                    id: r.slug,
                    label: r.subject,
                    href: `/review/${r.slug}`,
                    active: r.slug === feature?.slug,
                  }))}
                />
              </PanelGroup>
            )}

            {useCasesHere.length > 0 && (
              <PanelGroup title={t('review.byUseCase')}>
                <PanelList
                  items={[
                    {
                      id: 'any',
                      label: t('category.all'),
                      active: activeUse === null,
                      onSelect: () => setParam('use', null),
                    },
                    ...useCasesHere.map((c) => ({
                      id: c.id,
                      label: t(`home.use.${c.id}`),
                      count: inCategory.filter((r) => r.useCases.includes(c.id)).length,
                      active: activeUse === c.id,
                      onSelect: () => setParam('use', c.id),
                    })),
                  ]}
                />
              </PanelGroup>
            )}

            <PanelGroup title={t('review.reviews')}>
              <PanelList
                items={populatedCategories().map((c) => ({
                  id: c.id,
                  label: c.label,
                  count: reviewsInCategory(c.id).length,
                  href: `/reviews/${c.id}`,
                  active: c.id === category,
                }))}
              />
            </PanelGroup>
          </aside>

          <div className="landing__feed">
            <HeroBlock
              eyebrow={`${meta.kicker} · ${t('common.reviewed', {
                date: feature?.reviewedOn ?? lastVerified(),
              })}`}
              title={meta.label}
              verdict={meta.blurb}
            />

            {feature && (
              <FeatureBlock
                kicker={`${meta.kicker} · ${t('review.topPick')}`}
                title={feature.subject}
                verdict={feature.summary}
                score={feature.score}
                meta={
                  feature.testedHours != null
                    ? t('review.tested', { hours: feature.testedHours })
                    : undefined
                }
                href={`/review/${feature.slug}`}
                cta={t('review.readFull')}
              />
            )}

            {/* GPU cloud is the only category with live pricing. */}
            {category === 'gpu-cloud' && (
              <>
                <div id="compare">
                  <PriceTable variant="grid" />
                </div>
                <CostCalculator />
              </>
            )}

            <section className="feed-section">
            <SectionTitle>
              {t('review.allInCategory', { label: meta.label })}
            </SectionTitle>

            <FeedSearch
              id="category-q"
              value={query}
              onChange={updateQuery}
              placeholder={t('review.searchPlaceholder')}
              label={t('review.search')}
              resultCount={filtered.length}
              resultLabel={query.trim() ? t('guides.resultsLabel') : undefined}
            />

            {/* Use-case filter row, mirroring the panel. */}
            {useCasesHere.length > 0 && (
              <CategoryFilter
                chips={useCasesHere.map((c) => ({
                  id: c.id,
                  label: t(`home.use.${c.id}`),
                  count: inCategory.filter((r) => r.useCases.includes(c.id)).length,
                }))}
                activeId={activeUse}
                basePath={`/reviews/${category}`}
                allLabel={t('category.all')}
                paramName="use"
              />
            )}

            {rest.length > 0 ? (
              <Grid min="15rem">
                {rest.map((r, i) => (
                  <ReviewTile key={r.slug} review={r} rank={i} />
                ))}
              </Grid>
            ) : query.trim() ? (
              <NoResults query={query.trim()} onClear={() => updateQuery('')} />
            ) : inCategory.length === 0 ? (
              /*
               * GPU cloud has no written reviews now — its page is the price
               * comparison above. Saying "coming soon" there would contradict
               * the table the reader is looking at, so it says what the page
               * actually is.
               */
              <Prose>
                {category === 'gpu-cloud'
                  ? t('category.pricesOnly')
                  : t('review.comingSoonBody')}
              </Prose>
            ) : (
              <Prose>{t('category.empty')}</Prose>
            )}
            </section>
          </div>
        </div>
      </div>
    </Page>
  )
}

/* ————————————————————————————————————————————————
 * /review/:slug — one review.
 * ———————————————————————————————————————————————— */

export function ReviewPage() {
  const { slug } = useParams()
  const { t } = useI18n()
  const review = REVIEWS_BY_SLUG[slug ?? '']

  if (!review) {
    return (
      <Page>
        <Seo
          title={t('common.notFound.title')}
          description={t('common.notFound.body')}
          path={`/review/${slug ?? ''}`}
          noIndex
        />
        <Kicker>404</Kicker>
        <PageTitle>{t('common.notFound.title')}</PageTitle>
        <Lead>{t('common.notFound.body')}</Lead>
        <LocaleLink className="aff-cta" to="/reviews">
          {t('review.reviews')}
        </LocaleLink>
      </Page>
    )
  }

  const meta = REVIEW_CATEGORIES_BY_ID[review.category]
  const provider = review.providerSlug
    ? PROVIDERS_BY_SLUG[review.providerSlug]
    : undefined
  const seo = seoFrom(review, {
    title: `${review.subject} review`,
    description: review.summary,
  })
  const relatedGuides = (review.relatedGuideSlugs ?? [])
    .map((slug) => getPostBySlug(slug))
    .filter((post): post is NonNullable<typeof post> => Boolean(post))

  const crumbs = [
    { label: t('nav.home'), to: '/' },
    { label: t('review.reviews'), to: '/reviews' },
    { label: meta.label, to: `/reviews/${meta.id}` },
    { label: review.subject },
  ]

  return (
    <Page>
      <Seo
        title={seo.title}
        description={seo.description}
        image={seo.image}
        keywords={review.seoKeywords}
        path={`/review/${review.slug}`}
        type="article"
        publishedTime={review.reviewedOn}
        jsonLd={graph(
          reviewJsonLd({
            subject: review.subject,
            score: review.score,
            summary: review.summary,
            body: review.method,
            author: review.author,
            datePublished: review.reviewedOn,
            url: `${SITE_URL}/review/${review.slug}`,
            category: meta.label,
            pros: review.pros,
            cons: review.cons,
          }),
          breadcrumbJsonLd(crumbs),
        )}
      />
      <LocaleBreadcrumbs items={crumbs} />

      <div className="landing">
        <div className="landing__shell">
          <aside className="landing__sidebar">
            <PanelGroup title={meta.label}>
              <PanelList
                items={reviewsInCategory(review.category).map((r) => ({
                  id: r.slug,
                  label: r.subject,
                  href: `/review/${r.slug}`,
                  active: r.slug === review.slug,
                }))}
              />
            </PanelGroup>
            <PanelGroup title={t('review.reviews')}>
              <PanelList
                items={populatedCategories().map((c) => ({
                  id: c.id,
                  label: c.label,
                  count: reviewsInCategory(c.id).length,
                  href: `/reviews/${c.id}`,
                }))}
              />
            </PanelGroup>
          </aside>

          <div className="landing__feed">
            <HeroBlock
              eyebrow={`${meta.kicker} · ${t('review.reviewedOn', { date: review.reviewedOn })}`}
              title={review.headline ?? review.subject}
              verdict={review.summary}
              actions={
                <>
                  <ShareBar title={`${review.subject} review`} />
                  <BackButton fallback="/reviews" />
                </>
              }
              media={
                /*
                 * The category illustration. Every other surface on the site
                 * pairs its copy with a drawing from the same set — the guide
                 * rail, the home hero, the listing tiles — so a review with no
                 * art read as the one page that had not been finished.
                 */
                (() => {
                  const Scene = reviewCategoryScene(review.category)
                  return (
                    <figure className="home-hero__art">
                      <Scene className="play-art" />
                    </figure>
                  )
                })()
              }
            />

            <ReviewBlock review={review} showSummary={false} />
            <OfferBox offerId={review.offerId ?? review.providerSlug} placement="review-page" />

            {/*
              The specification table sits here, once, near the top — a reader
              deciding whether a product is worth reading about wants the numbers
              before the prose. It used to be duplicated at the bottom as well,
              which put "At a glance" on the page twice.
            */}
            {(review.specs?.length || provider) && (
              <>
                <SectionTitle>{t('review.specs')}</SectionTitle>
                <SpecList
                  items={
                    review.specs?.length
                      ? review.specs
                      : [
                          { label: t('spec.bestFor'), value: provider!.bestFor },
                          { label: t('spec.billing'), value: provider!.billing },
                          { label: t('spec.regions'), value: provider!.regions },
                          {
                            label: t('spec.freeTier'),
                            value: provider!.freeTier ?? t('spec.noneListed'),
                          },
                          { label: t('spec.pricesRead'), value: provider!.verifiedOn },
                        ]
                  }
                />
              </>
            )}

            {/*
              The long-form body, when a review has one. The GPU-cloud reviews
              predate this and skip it; a product review with photographs needs
              somewhere to put them between the spec table and the verdict.
            */}
            {review.sections?.length ? (
              <div className="panel panel--article">
                {review.sections.map((section, index) => (
                  <section key={section.heading} id={sectionId(section.heading, index)}>
                    <h2 className="engage-section-title">{section.heading}</h2>
                    {section.blocks?.length ? (
                      <GuideBlocks blocks={section.blocks} />
                    ) : (
                      <p>{section.body}</p>
                    )}
                  </section>
                ))}
              </div>
            ) : null}

            {provider && (
              <>
                <SectionTitle>{t('review.pricing')}</SectionTitle>
                <PriceTable model="H100 SXM" />
              </>
            )}

            {/*
              The verdict has two wordings. The long one explains why the
              headline differs from the sub-score average; it is wrong when the
              two coincide, which happens on Vast.ai (3.5 and 3.5) and would
              read as "3.5, which is not the average of the sub-scores (3.5)".
            */}
            <Callout label={t('review.verdict')}>
              <p>
                {t(
                  Math.abs(review.score - averageSubScore(review)) < 0.05
                    ? 'review.verdictBodyEven'
                    : 'review.verdictBody',
                  {
                    name: review.subject,
                    score: review.score.toFixed(1),
                    average: averageSubScore(review).toFixed(1),
                  },
                )}
              </p>
            </Callout>

            <div className="ui-review__actions">
              {provider && (
                <AffiliateLink
                  provider={provider}
                  className="aff-cta"
                  placement="review-page"
                >
                  {t('common.visit')} {review.subject}
                </AffiliateLink>
              )}
              <LocaleLink
                className="aff-cta aff-cta--ghost"
                to={`/reviews/${review.category}`}
              >
                {t('review.moreIn', { label: meta.label })}
              </LocaleLink>
            </div>

            <RelatedLinks
              title={t('engage.related')}
              items={relatedGuides.map((post) => ({
                to: `/post/${post.slug}`,
                label: post.title,
              }))}
            />

            <section className="feed-section">
            <SectionTitle>{t('review.otherReviews')}</SectionTitle>
            <Grid min="15rem">
              {reviewsByScore()
                .filter((r) => r.slug !== review.slug)
                .map((r) => (
                  <ReviewTile key={r.slug} review={r} />
                ))}
            </Grid>
            </section>
          </div>
        </div>
      </div>
    </Page>
  )
}
