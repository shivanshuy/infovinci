import { useParams } from '../routing/router'
import { Seo } from '../seo/Seo'
import { breadcrumbJsonLd, graph } from '../seo/jsonLd'
import { LocaleBreadcrumbs, LocaleLink } from '../ui/LocaleLink'
import { Kicker, Lead, Page, PageTitle } from '../ui'
import { useI18n } from '../i18n/I18nProvider'
import { CONTENT_PAGES_BY_SLUG } from '../content/load'
import { seoFrom, sectionId } from '../content/seo'
import { OfferBox, ShareBar, Toc } from '../ui/Engage'

/**
 * Generic page template.
 *
 * Add a file in `src/content/pages/` and this route renders it at `/p/:slug`
 * with SEO, a table of contents, share buttons, and an optional offer.
 *
 * `slug` and `path` override the route-derived values for pages that need to
 * live at the root rather than under `/p/` — a privacy policy at
 * `/privacy-policy` is the conventional address, and affiliate networks look
 * for it there. The route file passes the override; the content file stays a
 * plain data module.
 */
export function ContentPage({ slug: slugOverride, path }: { slug?: string; path?: string } = {}) {
  const params = useParams()
  const { t } = useI18n()
  const slug = slugOverride ?? params.slug
  const page = slug ? CONTENT_PAGES_BY_SLUG[slug] : undefined
  const canonical = path ?? `/p/${slug ?? ''}`

  if (!page) {
    return (
      <Page>
        <Seo
          title={t('common.notFound.title')}
          description={t('common.notFound.body')}
          path={canonical}
          noIndex
        />
        <Kicker>404</Kicker>
        <PageTitle>{t('common.notFound.title')}</PageTitle>
        <Lead>{t('common.notFound.body')}</Lead>
        <LocaleLink className="aff-cta" to="/">
          {t('common.notFound.cta')}
        </LocaleLink>
      </Page>
    )
  }

  const seo = seoFrom(page, { title: page.title, description: page.description })
  const toc = page.sections.map((section, index) => ({
    id: sectionId(section.heading, index),
    label: section.heading,
  }))
  const crumbs = [
    { label: t('nav.home'), to: '/' },
    { label: page.title },
  ]

  return (
    <Page>
      <Seo
        title={seo.title}
        description={seo.description}
        image={seo.image}
        path={canonical}
        type="article"
        publishedTime={page.updated}
        jsonLd={graph(breadcrumbJsonLd(crumbs))}
      />
      <LocaleBreadcrumbs items={crumbs} />
      <Kicker>{t('engage.page')}</Kicker>
      <PageTitle>{page.title}</PageTitle>
      <Lead>{page.description}</Lead>
      <ShareBar title={page.title} />
      <Toc items={toc} />
      <div className="panel panel--article">
        {page.sections.map((section, index) => (
          <section key={section.heading} id={sectionId(section.heading, index)}>
            <h2 className="engage-section-title">{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </div>
      <OfferBox offerId={page.offerId} placement="content-page" />
    </Page>
  )
}
