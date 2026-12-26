import { Link, type LinkProps } from '../routing/router'
import { useI18n } from '../i18n/I18nProvider'

/**
 * Locale-aware router link.
 *
 * Use this instead of `<Link>` everywhere. It prefixes the active locale, so
 * `/products` becomes `/de/products` for a German reader and every link on the
 * site stays inside that language. That is what makes language deep-linkable:
 * the URL alone determines what a shared link opens in.
 */
export function LocaleLink({ to, ...rest }: LinkProps) {
  const { localizedPath } = useI18n()
  const target = typeof to === 'string' ? localizedPath(to) : to
  return <Link to={target} {...rest} />
}

/** Locale-aware breadcrumb trail. */
export function LocaleBreadcrumbs({
  items,
}: {
  items: { label: string; to?: string }[]
}) {
  return (
    <nav className="aff-crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          return (
            <li key={`${item.label}-${i}`}>
              {item.to && !isLast ? (
                <LocaleLink to={item.to}>{item.label}</LocaleLink>
              ) : (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              )}
              {!isLast && (
                <span className="aff-crumbs__sep" aria-hidden>
                  {' / '}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
