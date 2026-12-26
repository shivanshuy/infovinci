import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { getPostByRouteParam } from '../blog/posts'
import { ArticleBody } from '../article/ArticleBody'
import { EdgeStackGuide } from '../article/edge-stack/EdgeStackGuide'
import { PiiGuide } from '../article/pii/PiiGuide'
import { A2aGuide } from '../article/a2a/A2aGuide'
import { A2uiGuide } from '../article/a2ui/A2uiGuide'
import { A2A_SLUG, A2UI_SLUG, EDGE_STACK_SLUG, PII_AGENTS_SLUG } from '../article/registry'
import { Seo, SITE_URL } from '../seo/Seo'
import { articleJsonLd, breadcrumbJsonLd, graph } from '../seo/jsonLd'
import { LocaleBreadcrumbs, LocaleLink } from '../ui/LocaleLink'
import { Callout, Kicker, Page, PageTitle, Lead } from '../ui'
import { useI18n } from '../i18n/I18nProvider'
import { categoryForGuide } from '../data/guideCategories'
import { seoFrom, readingMinutes, sectionId } from '../content/seo'
import { CONTENT_GUIDES_BY_SLUG } from '../content/load'
import { OfferBox, RelatedLinks, ShareBar, Toc } from '../ui/Engage'
import { REVIEWS_BY_SLUG } from '../data/reviews'

/**
 * One guide.
 *
 * Reads bundled content only — there is no API call. Each guide has its own
 * indexable URL with full metadata: title, description, canonical, hreflang,
 * Open Graph, and `TechArticle` + `BreadcrumbList` schema.
 */
export function PostPage() {
  const { id } = useParams()
  const { t } = useI18n()

  const post = useMemo(() => (id ? getPostByRouteParam(id) : undefined), [id])

  if (!post) {
    return (
      <Page>
        <Seo
          title={t('common.notFound.title')}
          description={t('common.notFound.body')}
          path={`/post/${id ?? ''}`}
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
    { label: t('nav.learn'), to: '/posts' },
    ...(cat ? [{ label: cat.label, to: `/posts?category=${cat.id}` }] : []),
    { label: post.title },
  ]

  return (
    <Page>
      <Seo
        title={seo.title}
        description={seo.description}
        image={seo.image}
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
        )}
      />

      <LocaleBreadcrumbs items={crumbs} />

      <Kicker>{cat?.label ?? post.category}</Kicker>
      <PageTitle>{post.title}</PageTitle>
      <Lead>{post.summary}</Lead>
      <p className="engage-readtime">{t('engage.readTime', { minutes })}</p>
      <ShareBar title={post.title} />
      <Toc items={toc} />

      {post.slug === EDGE_STACK_SLUG ? (
        <div className="panel panel--article">
          <EdgeStackGuide />
        </div>
      ) : post.slug === PII_AGENTS_SLUG ? (
        <div className="panel panel--article">
          <PiiGuide />
        </div>
      ) : post.slug === A2A_SLUG ? (
        <div className="panel panel--article">
          <A2aGuide />
        </div>
      ) : post.slug === A2UI_SLUG ? (
        <div className="panel panel--article">
          <A2uiGuide />
        </div>
      ) : contentGuide ? (
        <div className="panel panel--article">
          {contentGuide.sections.map((section, index) => (
            <section key={section.heading} id={sectionId(section.heading, index)}>
              <h2 className="engage-section-title">{section.heading}</h2>
              <p>{section.body}</p>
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

      <OfferBox offerId={post.offerId} placement="guide-page" />
      <RelatedLinks
        title={t('engage.related')}
        items={
          relatedReview
            ? [{ to: `/review/${relatedReview.slug}`, label: relatedReview.subject }]
            : []
        }
      />

      <Callout label={t('guides.nextStep')}>
        <p>{t('guides.nextStepBody')}</p>
        <div className="home-hero__actions">
          <LocaleLink className="aff-cta" to="/reviews">
            {t('guides.compareCta')}
          </LocaleLink>
          <LocaleLink className="aff-cta aff-cta--ghost" to="/posts">
            {t('home.allGuides')}
          </LocaleLink>
        </div>
      </Callout>

      <div className="aff-links" style={{ marginTop: '1rem' }}>
        <LocaleLink to="/posts">← {t('nav.learn')}</LocaleLink>
        {cat && (
          <LocaleLink to={`/posts?category=${cat.id}`}>{cat.label}</LocaleLink>
        )}
      </div>
    </Page>
  )
}
