import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Seo } from '../seo/Seo'
import { HeroBlock, ListCard, FeedSearch } from '../ui/HeroBlock'
import { CategoryFilter } from '../ui/CategoryFilter'
import { PanelGroup, PanelList } from '../ui/SplitLayout'
import { Grid, Page, Prose, SectionTitle } from '../ui'
import { useI18n } from '../i18n/I18nProvider'
import { staticPostsWithIds } from '../blog/posts'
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
 * Uses the same components as the reviews index — `HeroBlock`, `PanelGroup`,
 * `FeedSearch`, `ListCard` — so the two pages are structurally identical. The
 * filter appears once, in the left panel, never duplicated in the feed.
 */
export function GuidesPage() {
  const { t } = useI18n()
  const [params, setParams] = useSearchParams()
  const rawCat = params.get('category')
  const activeCat =
    rawCat && rawCat in GUIDE_CATEGORIES_BY_ID ? (rawCat as GuideCategoryId) : null
  const query = params.get('q') ?? ''

  const posts = useMemo(() => staticPostsWithIds(), [])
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

  return (
    <Page>
      <Seo
        title={activeMeta ? activeMeta.label : t('page.guides.title')}
        description={activeMeta ? activeMeta.blurb : t('page.guides.lead')}
        path="/posts"
      />

      <div className="landing">
        <div className="landing__shell">
          <aside className="landing__sidebar">
            {categoryWidget}
          </aside>

          <div className="landing__feed">
            <HeroBlock
              eyebrow={t('nav.learn')}
              title={activeMeta ? activeMeta.label : t('page.guides.title')}
              verdict={activeMeta ? activeMeta.blurb : t('page.guides.lead')}
              showDisclosure={false}
            />

            <SectionTitle>
              {activeMeta
                ? t('category.seeAll', { label: activeMeta.label })
                : t('page.guides.all')}
            </SectionTitle>

            <FeedSearch
              id="guides-q"
              value={query}
              onChange={updateQuery}
              placeholder={t('guides.searchPlaceholder')}
              label={t('guides.search')}
              resultCount={visible.length}
              resultLabel={query.trim() ? t('guides.resultsLabel') : undefined}
            />

            {/* Category filter row. Mirrors the left panel so a reader can filter
                from either place, and so this page and the reviews index match. */}
            <CategoryFilter
              chips={GUIDE_CATEGORIES.filter(
                (c) => guidesInCategory(slugs, c.id).length > 0,
              ).map((c) => ({
                id: c.id,
                label: c.label,
                count: guidesInCategory(slugs, c.id).length,
              }))}
              activeId={activeCat}
              basePath="/posts"
              allLabel={t('category.all')}
            />

            {rest.length === 0 ? (
              <Prose>{t('category.empty')}</Prose>
            ) : (
              <Grid min="14rem">
                {rest.map((post) => (
                  <ListCard
                    key={post.slug}
                    kind={
                      GUIDE_CATEGORIES_BY_ID[GUIDE_CATEGORY_BY_SLUG[post.slug]]?.label ??
                      post.category
                    }
                    title={post.title}
                    summary={post.summary}
                    href={`/post/${post.slug}`}
                    ctaLabel={t('guides.readFull')}
                  />
                ))}
              </Grid>
            )}
          </div>
        </div>
      </div>
    </Page>
  )
}
