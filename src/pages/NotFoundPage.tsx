import { useT } from '../i18n/I18nProvider'
import { LocaleLink } from '../ui/LocaleLink'
import { Seo } from '../seo/Seo'
import { Kicker, Page, PageTitle, Lead } from '../ui'

export function NotFoundPage() {
  const t = useT()
  return (
    <Page>
      <Seo
        title={t('common.notFound.title')}
        description={t('common.notFound.body')}
        path="/404"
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
