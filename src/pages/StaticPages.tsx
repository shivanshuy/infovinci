import { Seo } from '../seo/Seo'
import { LocaleLink } from '../ui/LocaleLink'
import { PanelGroup, PanelList } from '../ui/SplitLayout'
import { Callout, Page, Prose, SectionTitle } from '../ui'
import { AboutScene } from '../ui/playful'
import { useI18n } from '../i18n/I18nProvider'
import { hasAffiliatePrograms } from '../data/providers'
import { lastReviewed, populatedCategories } from '../data/reviews'
import { breadcrumbJsonLd, graph, organizationJsonLd } from '../seo/jsonLd'

const CONTACT_EMAIL = 'shiv.orian@gmail.com'

/**
 * About page.
 *
 * A real person, a playful bio, and a way to write. Method and independence
 * stay on the page because trust still depends on them.
 */
export function AboutPage() {
  const { t } = useI18n()

  return (
    <Page>
      <Seo
        title={t('about.title')}
        description={t('about.lead')}
        path="/about"
        jsonLd={graph(
          organizationJsonLd(),
          breadcrumbJsonLd([{ label: t('nav.home'), to: '/' }, { label: t('nav.about') }]),
        )}
      />

      <div className="landing">
        <div className="landing__shell">
          <aside className="landing__sidebar">
            <PanelGroup title={t('about.jump')}>
              <PanelList
                items={[
                  { id: 'bio', label: t('about.bioTitle'), href: '#bio' },
                  { id: 'work', label: t('about.howWeWork'), href: '#work' },
                  { id: 'method', label: t('about.method'), href: '#method' },
                  { id: 'earn', label: t('about.howWeEarn'), href: '#earn' },
                ]}
              />
            </PanelGroup>
          </aside>

          <div className="landing__feed">
            <section className="play-about" id="bio" aria-labelledby="about-title">
              <div className="play-about__art">
                <AboutScene className="play-art play-art--about" />
              </div>
              <div className="play-about__copy">
                <p className="play-hero__eyebrow">{t('about.kicker')}</p>
                <h1 className="play-about__title" id="about-title">
                  {t('about.title')}
                </h1>
                <p className="play-about__lead">{t('about.lead')}</p>
                <p className="play-about__bio">{t('about.bioBody')}</p>
                <p className="play-about__bio">{t('about.bioBody2')}</p>
                <p className="play-about__email-label">{t('about.emailLabel')}</p>
                <a className="play-about__email" href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
                <p className="play-about__hello">{t('about.hello')}</p>
              </div>
            </section>

            <section id="work">
              <SectionTitle>{t('about.howWeWork')}</SectionTitle>
              <Prose>{t('about.howWeWorkBody')}</Prose>
            </section>

            <section id="method">
              <SectionTitle>{t('about.method')}</SectionTitle>
              <ul className="aff-bullets">
                <li>
                  <b>{t('about.methodRead')}</b> {t('about.methodReadBody')}
                </li>
                <li>
                  <b>{t('about.methodNormalise')}</b> {t('about.methodNormaliseBody')}
                </li>
                <li>
                  <b>{t('about.methodVerify')}</b>{' '}
                  {t('about.methodVerifyBody', { date: lastReviewed() })}
                </li>
              </ul>
            </section>

            <section id="earn">
              <SectionTitle>{t('about.howWeEarn')}</SectionTitle>
              <Prose>{t('about.howWeEarnBody')}</Prose>

              <Callout label={t('about.independence')}>
                <p>{t('about.independenceBody')}</p>
              </Callout>
            </section>

            <SectionTitle>{t('about.covered')}</SectionTitle>
            <ul className="aff-links">
              {populatedCategories().map((category) => (
                <li key={category.id}>
                  <LocaleLink to={`/reviews/${category.id}`}>{category.label}</LocaleLink>
                  {' — '}
                  {category.blurb}
                </li>
              ))}
            </ul>
            <Prose>{t('about.moreSoon')}</Prose>

            <SectionTitle>{t('common.related')}</SectionTitle>
            <ul className="aff-links">
              {hasAffiliatePrograms() && (
                <li>
                  <LocaleLink to="/disclosure">{t('disclosure.title')}</LocaleLink>
                </li>
              )}
              <li>
                <LocaleLink to="/reviews">{t('review.reviews')}</LocaleLink>
              </li>
              <li>
                <LocaleLink to="/posts">{t('nav.learn')}</LocaleLink>
              </li>
              <li>
                <LocaleLink to="/p/how-we-review">{t('about.method')}</LocaleLink>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Page>
  )
}

/** Full affiliate policy. */
export function DisclosurePage() {
  const { t } = useI18n()

  return (
    <Page>
      <Seo
        title={t('disclosure.title')}
        description={t('disclosure.lead')}
        path="/disclosure"
        noIndex={!hasAffiliatePrograms()}
      />
      <p className="play-hero__eyebrow">{t('footer.disclosure')}</p>
      <h1 className="play-about__title">{t('disclosure.title')}</h1>
      <p className="play-about__lead">{t('disclosure.lead')}</p>

      <SectionTitle>{t('disclosure.how')}</SectionTitle>
      <Prose>{t('disclosure.howBody')}</Prose>

      <SectionTitle>{t('disclosure.what')}</SectionTitle>
      <Prose>{t('disclosure.whatBody')}</Prose>

      <SectionTitle>{t('disclosure.ranking')}</SectionTitle>
      <Prose>{t('disclosure.rankingBody')}</Prose>

      <SectionTitle>{t('disclosure.links')}</SectionTitle>
      <Prose>{t('disclosure.linksBody')}</Prose>

      <Callout label={t('disclosure.summary')}>
        <p>{t('disclosure.summaryBody')}</p>
      </Callout>
    </Page>
  )
}
