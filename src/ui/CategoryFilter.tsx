import { useSearchParams } from '../routing/router'
import { useT } from '../i18n/I18nProvider'
import { LocaleLink } from './LocaleLink'

/**
 * Category filter chips.
 *
 * Rendered as real links with a query parameter (`?category=training`) rather
 * than component state, so a filtered view is deep-linkable and shareable — the
 * same principle as locale being in the URL.
 */
export type CategoryChip = {
  id: string
  label: string
  count?: number
}

export function CategoryFilter({
  chips,
  activeId,
  basePath,
  allLabel,
  paramName = 'category',
}: {
  chips: CategoryChip[]
  activeId: string | null
  basePath: string
  allLabel: string
  paramName?: string
}) {
  const t = useT()
  const [params] = useSearchParams()

  function hrefFor(id: string | null) {
    const next = new URLSearchParams(params)
    if (id) next.set(paramName, id)
    else next.delete(paramName)
    const qs = next.toString()
    return qs ? `${basePath}?${qs}` : basePath
  }

  return (
    <nav className="ui-chips" aria-label={t('category.filter')}>
      <LocaleLink
        className={`ui-chip${activeId === null ? ' ui-chip--active' : ''}`}
        to={hrefFor(null)}
        aria-current={activeId === null ? 'page' : undefined}
      >
        {allLabel}
      </LocaleLink>
      {chips.map((chip) => {
        const isActive = chip.id === activeId
        return (
          <LocaleLink
            key={chip.id}
            className={`ui-chip${isActive ? ' ui-chip--active' : ''}`}
            to={hrefFor(chip.id)}
            aria-current={isActive ? 'page' : undefined}
          >
            {chip.label}
            {chip.count != null && <span className="ui-chip__count">{chip.count}</span>}
          </LocaleLink>
        )
      })}
    </nav>
  )
}

/** Heading block for a category hub: label, blurb, and count. */
export function CategoryHeader({
  label,
  blurb,
  count,
}: {
  label: string
  blurb: string
  count?: number
}) {
  return (
    <header className="ui-cathead">
      <h2 className="ui-cathead__title">
        {label}
        {count != null && <span className="ui-cathead__count">{count}</span>}
      </h2>
      <p className="ui-cathead__blurb">{blurb}</p>
    </header>
  )
}
