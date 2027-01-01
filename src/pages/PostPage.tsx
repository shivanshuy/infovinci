import { lazy, Suspense, useMemo, type ComponentType } from 'react'
import { useParams } from '../routing/router'
import { getPostByRouteParam, isGuidePost } from '../blog/posts'
import { ArticleBody } from '../article/ArticleBody'
import { GuideBlocks } from '../article/GuideBlocks'
import { A2A_SLUG, A2UI_SLUG, EDGE_STACK_SLUG, PII_AGENTS_SLUG } from '../article/registry'

/**
 * Interactive guides stay out of the shared post chunk.
 *
 * Edge Stack and A2A pull in Three.js. Loading those modules only for the guide
 * that needs them keeps an ordinary article such as MCP from downloading the
 * 3D runtime before its text can paint.
 */
const EdgeStackGuide = lazy(() =>
  import('../article/edge-stack/EdgeStackGuide').then((m) => ({ default: m.EdgeStackGuide })),
)
const PiiGuide = lazy(() =>
  import('../article/pii/PiiGuide').then((m) => ({ default: m.PiiGuide })),
)
const A2aGuide = lazy(() =>
  import('../article/a2a/A2aGuide').then((m) => ({ default: m.A2aGuide })),
)
const A2uiGuide = lazy(() =>
  import('../article/a2ui/A2uiGuide').then((m) => ({ default: m.A2uiGuide })),
)
import { Seo, SITE_URL } from '../seo/Seo'
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, graph } from '../seo/jsonLd'
import { LocaleBreadcrumbs, LocaleLink } from '../ui/LocaleLink'
import { Callout, Kicker, Page, PageTitle, Lead } from '../ui'
import { HeroBlock } from '../ui/HeroBlock'
import { useI18n } from '../i18n/I18nProvider'
import { categoryForGuide } from '../data/guideCategories'
import { postScene } from '../ui/playful'
import { seoFrom, readingMinutes, sectionId } from '../content/seo'
import { CONTENT_GUIDES_BY_SLUG } from '../content/load'
import { BackButton, OfferBox, RelatedLinks, ShareBar, Toc } from '../ui/Engage'
import { REVIEWS_BY_SLUG } from '../data/reviews'

/**
 * One guide.
 *
 * Reads bundled content only — there is no API call. Each guide has its own
 * indexable URL with full metadata: title, description, canonical, hreflang,
 * Open Graph, and `TechArticle` + `BreadcrumbList` schema.
 */
export function PostPage({ Guide }: { Guide?: ComponentType } = {}) {
  const { id } = useParams()
  const { t, pathWithoutLocale } = useI18n()
  // `/post/@id` provides `id`. The four interactive guides use a static route,
  // so the slug is the last path segment instead.
  const slug = id ?? pathWithoutLocale.split('/').filter(Boolean).at(-1)

  const post = useMemo(() => (slug ? getPostByRouteParam(slug) : undefined), [slug])

  if (!post) {
    return (
      <Page>
        <Seo
          title={t('common.notFound.title')}
          description={t('common.notFound.body')}
          path={`/post/${slug ?? ''}`}
          noIndex
        />
        <Kicker>404</Kicker>
        <PageTitle>{t('common.notFound.title')}</PageTitle>
        <Lead>{t('common.notFound.body')}</Lead>
        <LocaleLink className="aff-cta" to="/posts">
          {t('nav.learn')}
        </LocaleLink>
      </Page>
    )
  }

  const cat = categoryForGuide(post.slug)
  const isBlog = !isGuidePost(post)
  const parentPath = isBlog ? '/blog' : '/posts'
  const parentLabel = isBlog ? t('nav.blog') : t('nav.learn')
  const allParentLabel = isBlog ? t('home.allBlog') : t('home.allGuides')
  const url = `${SITE_URL}/post/${post.slug}`
  const seo = seoFrom(post, { title: post.title, description: post.summary })
  const contentGuide = CONTENT_GUIDES_BY_SLUG[post.slug]
  const toc = (contentGuide?.sections ?? []).map((section, index) => ({
    id: sectionId(section.heading, index),
    label: section.heading,
  }))
  const relatedReview = post.relatedReviewSlug
    ? REVIEWS_BY_SLUG[post.relatedReviewSlug]
    : undefined
  const minutes = readingMinutes(
    `${post.summary} ${contentGuide?.sections.map((s) => s.body).join(' ') ?? post.summary}`,
  )

  const crumbs = [
    { label: t('nav.home'), to: '/' },
    { label: parentLabel, to: parentPath },
    ...(cat ? [{ label: cat.label, to: `${parentPath}?category=${cat.id}` }] : []),
    { label: post.title },
  ]

  return (
    <Page>
      <Seo
        title={seo.title}
        description={seo.description}
        image={seo.image}
        keywords={post.seoKeywords}
        path={`/post/${post.slug}`}
        type="article"
        publishedTime={post.dateISO}
        jsonLd={graph(
          articleJsonLd({
            headline: post.title,
            description: post.summary,
            url,
            datePublished: post.dateISO,
          }),
          breadcrumbJsonLd(crumbs),
          ...(post.faq && post.faq.length > 0 ? [faqJsonLd(post.faq)] : []),
        )}
      />

      <LocaleBreadcrumbs items={crumbs} />

      <div className="post">
        <div className="post__layout">
          {/*
            Same hero block as review pages: eyebrow, title, summary, and the
            share/back actions on the left, playful illustration on the right.
            Below 760px `.home-hero__art` hides the drawing automatically so the
            phone opens straight on the headline and summary.
          */}
          <div className="post__hero">
            <HeroBlock
              eyebrow={`${cat?.label ?? post.category} · ${t('engage.publishedLabel')} ${post.dateISO}`}
              title={post.title}
              verdict={post.summary}
              showDisclosure={Boolean(post.offerId)}
              actions={
                <>
                  <ShareBar title={post.title} />
                  <BackButton fallback={parentPath} />
                </>
              }
              media={
                (() => {
                  const Scene = postScene(post.slug, cat?.id ?? null)
                  return (
                    <figure className="home-hero__art">
                      <Scene className="play-art" />
                    </figure>
                  )
                })()
              }
            />
          </div>

          <aside className="post__aside">
            <section className="landing-widget post__info">
              <h2 className="landing-widget__title">
                <span className="landing-widget__title-icon" aria-hidden />
                {cat?.label ?? post.category}
              </h2>

              <dl className="post__facts">
                <div className="post__fact">
                  <dt>{t('engage.readTimeLabel')}</dt>
                  <dd>{t('engage.readTime', { minutes })}</dd>
                </div>
                <div className="post__fact">
                  <dt>{t('engage.publishedLabel')}</dt>
                  <dd>{post.dateISO}</dd>
                </div>
              </dl>
            </section>

            <Toc items={toc} />
          </aside>

          <div className="post__body">
            {Guide ? (
              <div className="panel panel--article">
                <Guide />
              </div>
            ) : post.slug === EDGE_STACK_SLUG ? (
              <div className="panel panel--article">
                <Suspense fallback={<p>{t('state.loadingPage')}</p>}>
                  <EdgeStackGuide />
                </Suspense>
              </div>
            ) : post.slug === PII_AGENTS_SLUG ? (
              <div className="panel panel--article">
                <Suspense fallback={<p>{t('state.loadingPage')}</p>}>
                  <PiiGuide />
                </Suspense>
              </div>
            ) : post.slug === A2A_SLUG ? (
              <div className="panel panel--article">
                <Suspense fallback={<p>{t('state.loadingPage')}</p>}>
                  <A2aGuide />
                </Suspense>
              </div>
            ) : post.slug === A2UI_SLUG ? (
              <div className="panel panel--article">
                <Suspense fallback={<p>{t('state.loadingPage')}</p>}>
                  <A2uiGuide />
                </Suspense>
              </div>
            ) : contentGuide ? (
              <div className="panel panel--article">
                {contentGuide.sections.map((section, index) => (
                  <section key={section.heading} id={sectionId(section.heading, index)}>
                    <h2 className="engage-section-title">{section.heading}</h2>
                    {/* A section carries either a paragraph or structured
                        blocks, never both: when `blocks` is present it is the
                        content, and `body` is only the plain-text summary used
                        for reading time. */}
                    {section.blocks?.length ? (
                      <GuideBlocks blocks={section.blocks} />
                    ) : (
                      <p>{section.body}</p>
                    )}
                  </section>
                ))}
              </div>
            ) : post.richDoc ? (
              <div className="panel panel--article">
                <ArticleBody doc={post.richDoc} />
              </div>
            ) : (
              <div className="panel">
                <p style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{post.body}</p>
              </div>
            )}

            {/*
              The closing call to action belongs in the article column, not in a
              full-width band under the whole layout: it is the last thing the
              reader of this guide sees, so it lines up with the text they just
              finished rather than stretching under the rail.
            */}
            <Callout label={t('guides.nextStep')}>
              <p>{t('guides.nextStepBody')}</p>
              <div className="home-hero__actions">
                <LocaleLink className="aff-cta" to="/reviews">
                  {t('guides.compareCta')}
                </LocaleLink>
                <LocaleLink className="aff-cta aff-cta--ghost" to={parentPath}>
                  {allParentLabel}
                </LocaleLink>
              </div>
            </Callout>
          </div>
        </div>

        <div className="post__foot">
          <OfferBox offerId={post.offerId} placement="guide-page" />
          <RelatedLinks
            title={t('engage.related')}
            items={
              relatedReview
                ? [{ to: `/review/${relatedReview.slug}`, label: relatedReview.subject }]
                : []
            }
          />
        </div>
      </div>
    </Page>
  )
}
