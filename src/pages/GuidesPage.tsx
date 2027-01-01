import { useMemo } from 'react'
import { useSearchParams } from '../routing/router'
import { Seo } from '../seo/Seo'
import { FeedSearch } from '../ui/HeroBlock'
import { CategoryFilter } from '../ui/CategoryFilter'
import { PanelGroup, PanelList } from '../ui/SplitLayout'
import { Card, Grid, Page, Prose, SectionTitle } from '../ui'
import { SITE_URL } from '../seo/Seo'
import { breadcrumbJsonLd, graph, itemListJsonLd } from '../seo/jsonLd'
import { LocaleLink } from '../ui/LocaleLink'
import { BlogScene, GuideScene, postScene } from '../ui/playful'
import { useI18n } from '../i18n/I18nProvider'
import { NoResults } from '../ui/Feedback'
import { blogPostsWithIds, guidesWithIds } from '../blog/posts'
import {
  GUIDE_CATEGORIES,
  GUIDE_CATEGORIES_BY_ID,
  GUIDE_CATEGORY_BY_SLUG,
  guidesInCategory,
  type GuideCategoryId,
} from '../data/guideCategories'

/**
 * Guides index.
 *
 * Same sidebar-plus-feed shell as reviews, with illustrated tiles so the
 * notebook feels like the rest of the playful site.
 */
export function GuidesPage({ kind = 'guide' }: { kind?: 'guide' | 'blog' } = {}) {
  const { t } = useI18n()
  const [params, setParams] = useSearchParams()
  const rawCat = params.get('category')
  const activeCat =
    rawCat && rawCat in GUIDE_CATEGORIES_BY_ID ? (rawCat as GuideCategoryId) : null
  const query = params.get('q') ?? ''

  const isBlog = kind === 'blog'
  const basePath = isBlog ? '/blog' : '/posts'
  const titleKey = isBlog ? 'page.blog.title' : 'page.guides.title'
  const leadKey = isBlog ? 'page.blog.lead' : 'page.guides.lead'
  const kickerKey = isBlog ? 'page.blog.kicker' : 'page.guides.kicker'
  const allKey = isBlog ? 'page.blog.all' : 'page.guides.all'
  const latestKey = isBlog ? 'listing.latestBlog' : 'listing.latestGuide'
  const navKey = isBlog ? 'nav.blog' : 'nav.learn'
  const readFullKey = isBlog ? 'blog.readFull' : 'guides.readFull'
  const searchKey = isBlog ? 'blog.search' : 'guides.search'
  const searchPlaceholderKey = isBlog ? 'blog.searchPlaceholder' : 'guides.searchPlaceholder'
  const resultsLabelKey = isBlog ? 'blog.resultsLabel' : 'guides.resultsLabel'
  const heroId = isBlog ? 'blog-title' : 'guides-title'
  const searchId = isBlog ? 'blog-q' : 'guides-q'

  const posts = useMemo(() => (isBlog ? blogPostsWithIds() : guidesWithIds()), [isBlog])
  const slugs = useMemo(() => posts.map((p) => p.slug), [posts])

  const searched = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter(
      (p) => p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q),
    )
  }, [posts, query])

  const visible = activeCat
    ? searched.filter((p) => GUIDE_CATEGORY_BY_SLUG[p.slug] === activeCat)
    : searched

  const activeMeta = activeCat ? GUIDE_CATEGORIES_BY_ID[activeCat] : null
  const rest = visible
  // Posts are already newest first. The top band shows that latest guide.
  const featured = activeCat
    ? posts.find((post) => GUIDE_CATEGORY_BY_SLUG[post.slug] === activeCat) ?? posts[0]
    : posts[0]

  function setParam(key: 'category', value: string | null) {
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

  const categoryWidget = (
    <PanelGroup title={t('category.filter')}>
      <PanelList
        items={[
          {
            id: 'all',
            label: t('category.all'),
            count: posts.length,
            active: activeCat === null,
            onSelect: () => setParam('category', null),
          },
          ...GUIDE_CATEGORIES.filter((c) => guidesInCategory(slugs, c.id).length > 0).map(
            (c) => ({
              id: c.id,
              label: c.label,
              count: guidesInCategory(slugs, c.id).length,
              active: activeCat === c.id,
              onSelect: () => setParam('category', c.id),
            }),
          ),
        ]}
      />
    </PanelGroup>
  )

  const featuredCat = featured ? GUIDE_CATEGORY_BY_SLUG[featured.slug] : null
  const HeroArt = featured
    ? postScene(featured.slug, featuredCat)
    : activeCat
      ? postScene(null, activeCat)
      : isBlog
        ? BlogScene
        : GuideScene

  return (
    <Page>
      <Seo
        title={activeMeta ? activeMeta.label : t(titleKey)}
        description={activeMeta ? activeMeta.blurb : t(leadKey)}
        path={basePath}
        noIndex={Boolean(query.trim() || activeCat)}
        jsonLd={
          activeCat || query.trim()
            ? null
            : graph(
                itemListJsonLd({
                  name: t(titleKey),
                  items: posts.map((post) => ({
                    name: post.title,
                    url: `${SITE_URL}/post/${post.slug}`,
                  })),
                }),
                breadcrumbJsonLd([
                  { label: t('nav.home'), to: '/' },
                  { label: t(navKey) },
                ]),
              )
        }
      />

      <div className="landing">
        <div className="landing__shell">
          <aside className="landing__sidebar">
            {categoryWidget}
          </aside>

          <div className="landing__feed">
            <section className="play-guide-hero" aria-labelledby={heroId}>
              <div className="play-guide-hero__copy">
                <p className="play-hero__eyebrow">
                  {featured
                    ? `${t(latestKey)} · ${t('common.updated', { date: featured.dateISO })}`
                    : t(kickerKey)}
                </p>
                <h1 className="play-guide-hero__title" id={heroId}>
                  {featured ? (
                    <LocaleLink to={`/post/${featured.slug}`}>{featured.title}</LocaleLink>
                  ) : activeMeta ? (
                    activeMeta.label
                  ) : (
                    t(titleKey)
                  )}
                </h1>
                <p className="play-guide-hero__lead">
                  {featured
                    ? featured.summary
                    : activeMeta
                      ? activeMeta.blurb
                      : t(leadKey)}
                </p>
              </div>
              <div className={`play-guide-hero__art${featuredCat ? ` play-guide-hero__art--${featuredCat}` : ''}`}>
                <HeroArt className="play-art play-art--guide-hero" />
              </div>
            </section>

            <section className="feed-section">
            <SectionTitle>
              {activeMeta
                ? t('category.seeAll', { label: activeMeta.label })
                : t(allKey)}
            </SectionTitle>

            <FeedSearch
              id={searchId}
              value={query}
              onChange={updateQuery}
              placeholder={t(searchPlaceholderKey)}
              label={t(searchKey)}
              resultCount={visible.length}
              resultLabel={query.trim() ? t(resultsLabelKey) : undefined}
            />

            <CategoryFilter
              chips={GUIDE_CATEGORIES.filter(
                (c) => guidesInCategory(slugs, c.id).length > 0,
              ).map((c) => ({
                id: c.id,
                label: c.label,
                count: guidesInCategory(slugs, c.id).length,
              }))}
              activeId={activeCat}
              basePath={basePath}
              allLabel={t('category.all')}
            />

            {rest.length === 0 ? (
              query.trim() ? (
                <NoResults query={query.trim()} onClear={() => updateQuery('')} />
              ) : (
                <Prose>{t('category.empty')}</Prose>
              )
            ) : (
              <Grid min="16rem">
                {rest.map((post) => {
                  const catId = GUIDE_CATEGORY_BY_SLUG[post.slug]
                  const Scene = postScene(post.slug, catId)
                  return (
                    <Card key={post.slug} as="section" accent={false} className="play-guide">
                      <div className={`play-guide__art play-guide__art--${catId ?? 'guide'}`}>
                        <Scene className="play-art play-art--guide" />
                      </div>
                      <span className="aff-card__kind">
                        {GUIDE_CATEGORIES_BY_ID[catId]?.label ?? post.category}
                      </span>
                      <h3 className="aff-card__title">
                        <LocaleLink to={`/post/${post.slug}`}>{post.title}</LocaleLink>
                      </h3>
                      <p className="aff-card__verdict">{post.summary}</p>
                      <LocaleLink to={`/post/${post.slug}`} className="aff-cta aff-cta--ghost">
                        {t(readFullKey)}
                      </LocaleLink>
                    </Card>
                  )
                })}
              </Grid>
            )}
            </section>
          </div>
        </div>
      </div>
    </Page>
  )
}
