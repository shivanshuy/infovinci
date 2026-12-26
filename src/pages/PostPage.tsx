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

  const crumbs = [
    { label: t('nav.home'), to: '/' },
    { label: t('nav.learn'), to: '/posts' },
    ...(cat ? [{ label: cat.label, to: `/posts?category=${cat.id}` }] : []),
    { label: post.title },
  ]

  return (
    <Page>
      <Seo
        title={post.title}
        description={post.summary}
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
      ) : post.richDoc ? (
        <div className="panel panel--article">
          <ArticleBody doc={post.richDoc} />
        </div>
      ) : (
        <div className="panel">
          <p style={{ whiteSpace: 'pre-wrap', margin: 0 }}>{post.body}</p>
        </div>
      )}

      <Callout label={t('guides.nextStep')}>
        <p>{t('guides.nextStepBody')}</p>
        <div className="home-hero__actions">
          <LocaleLink className="aff-cta" to="/reviews/gpu-cloud">
            {t('guides.compareCta')}
          </LocaleLink>
          <LocaleLink className="aff-cta aff-cta--ghost" to="/reviews">
            {t('guides.reviewCta')}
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
