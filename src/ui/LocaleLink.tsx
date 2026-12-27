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
  /*
   * A trail deep enough to be worth trimming on a phone. With only two crumbs
   * (Home / Page) hiding the current page would leave a lone "Home", which is
   * worse than the wrap it avoids; at three or more there is still a real path
   * left to show.
   */
  const trimmable = items.length >= 3

  return (
    <nav
      className={`aff-crumbs${trimmable ? ' aff-crumbs--deep' : ''}`}
      aria-label="Breadcrumb"
    >
      <ol>
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          // The separator sits after its own crumb, so the one belonging to the
          // crumb before the current page is the one that would be left dangling.
          const beforeCurrent = trimmable && i === items.length - 2
          return (
            <li
              key={`${item.label}-${i}`}
              className={isLast ? 'aff-crumbs__item aff-crumbs__item--current' : 'aff-crumbs__item'}
            >
              {item.to && !isLast ? (
                <LocaleLink to={item.to}>{item.label}</LocaleLink>
              ) : (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              )}
              {!isLast && (
                <span
                  className={`aff-crumbs__sep${beforeCurrent ? ' aff-crumbs__sep--before-current' : ''}`}
                  aria-hidden
                >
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
