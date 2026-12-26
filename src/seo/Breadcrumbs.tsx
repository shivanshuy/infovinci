import { Link } from '../routing/router'

export type Crumb = {
  label: string
  /** Omit on the current page — it renders as plain text, not a link. */
  to?: string
}

/**
 * Breadcrumb trail.
 *
 * Doubles as an internal-linking surface (every crumb is a real deep link) and
 * as the visible half of the `BreadcrumbList` structured data emitted by
 * `breadcrumbJsonLd`.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav className="aff-crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((item, i) => {
          const isLast = i === items.length - 1
          return (
            <li key={`${item.label}-${i}`}>
              {item.to && !isLast ? (
                <Link to={item.to}>{item.label}</Link>
              ) : (
                <span aria-current={isLast ? 'page' : undefined}>{item.label}</span>
              )}
              {!isLast && <span className="aff-crumbs__sep" aria-hidden> / </span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

/** `BreadcrumbList` structured data for a crumb trail. */
export function breadcrumbJsonLd(items: Crumb[], siteUrl: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      ...(item.to ? { item: `${siteUrl}${item.to}` } : {}),
    })),
  }
}
