import { Seo } from '../seo/Seo'
import { LocaleLink } from '../ui/LocaleLink'
import { Kicker, Page, PageTitle, Lead, Prose, SectionTitle, Callout } from '../ui'
import { useI18n } from '../i18n/I18nProvider'
import { PROVIDERS, hasAffiliatePrograms, lastVerified } from '../data/providers'

/**
 * About page.
 *
 * Stanford's credibility research ranks "show there is a real organization
 * behind the site" as a top trust signal, and affiliate conversion depends on
 * trust more than on polish. This page is a conversion asset, not an
 * afterthought.
 */
export function AboutPage() {
  const { t } = useI18n()

  return (
    <Page>
      <Seo title={t('about.title')} description={t('about.lead')} path="/about" />
      <Kicker>{t('nav.about')}</Kicker>
      <PageTitle>{t('about.title')}</PageTitle>
      <Lead>{t('about.lead')}</Lead>

      <SectionTitle>{t('about.howWeWork')}</SectionTitle>
      <Prose>{t('about.howWeWorkBody')}</Prose>

      <SectionTitle>{t('about.method')}</SectionTitle>
      <ul className="aff-bullets">
        <li>
          <b>{t('about.methodRead')}</b> {t('about.methodReadBody')}
        </li>
        <li>
          <b>{t('about.methodNormalise')}</b> {t('about.methodNormaliseBody')}
        </li>
        <li>
          <b>{t('about.methodVerify')}</b> {t('about.methodVerifyBody', { date: lastVerified() })}
        </li>
      </ul>

      <SectionTitle>{t('about.howWeEarn')}</SectionTitle>
      <Prose>{t('about.howWeEarnBody')}</Prose>

      <Callout label={t('about.independence')}>
        <p>{t('about.independenceBody')}</p>
      </Callout>

      <SectionTitle>{t('about.covered')}</SectionTitle>
      <ul className="aff-links">
        {PROVIDERS.map((p) => (
          <li key={p.slug}>
            {p.name} — {p.bestFor}
          </li>
        ))}
      </ul>

      <SectionTitle>{t('common.related')}</SectionTitle>
      <ul className="aff-links">
        {hasAffiliatePrograms() && (
          <li>
            <LocaleLink to="/disclosure">{t('disclosure.title')}</LocaleLink>
          </li>
        )}
        <li>
          <LocaleLink to="/reviews/gpu-cloud">{t('nav.compare')}</LocaleLink>
        </li>
      </ul>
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
      <Kicker>{t('footer.disclosure')}</Kicker>
      <PageTitle>{t('disclosure.title')}</PageTitle>
      <Lead>{t('disclosure.lead')}</Lead>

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
