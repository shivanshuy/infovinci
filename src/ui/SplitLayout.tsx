import type { ReactNode } from 'react'
import { LocaleLink } from './LocaleLink'

/**
 * Two-pane layout: a segregated navigation panel on the left, content on the
 * right.
 *
 * Used by both the home page and the reviews index so the site has one spatial
 * model. Readers learn it once: everything that filters or navigates lives on
 * the left, everything you read lives on the right.
 *
 * Below 860px the panes stack and the panel becomes a horizontal chip row,
 * because a sidebar on a phone consumes the whole screen.
 */
export function SplitLayout({
  panel,
  panelLabel,
  children,
}: {
  panel: ReactNode
  panelLabel: string
  children: ReactNode
}) {
  return (
    <div className="split">
      <aside className="split__panel" aria-label={panelLabel}>
        {panel}
      </aside>
      <div className="split__main">{children}</div>
    </div>
  )
}

/**
 * A titled group inside the left panel.
 *
 * Rendered as a bordered widget box — the same shape as `.landing-widget` on the
 * home page and `.iv-widget` in the reference mockup. The box is what makes the
 * panel read as crisp rather than as floating text: every group is a contained
 * card, and the rows inside it are separated by space, not by their own borders.
 */
export function PanelGroup({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="landing-widget">
      <h2 className="landing-widget__title">
        <span className="landing-widget__title-icon" aria-hidden />
        {title}
      </h2>
      {children}
    </section>
  )
}

/**
 * Vertical list of filter/navigation rows.
 *
 * Renders as buttons when `onSelect` is given (in-page filtering) and as links
 * when `href` is set (real navigation). Same visual treatment either way, so a
 * reader cannot tell which mechanism is underneath — and neither should matter.
 */
export type PanelItem = {
  id: string
  label: string
  count?: number
  href?: string
  active?: boolean
  disabled?: boolean
  onSelect?: () => void
}

export function PanelList({ items }: { items: PanelItem[] }) {
  return (
    <ul className="panel-list">
      {items.map((item) => {
        const cls = `panel-row${item.active ? ' panel-row--active' : ''}${
          item.disabled ? ' panel-row--disabled' : ''
        }`
        const inner = (
          <>
            <span className="panel-row__label">{item.label}</span>
            {item.count != null && <span className="panel-row__count">{item.count}</span>}
          </>
        )

        return (
          <li key={item.id}>
            {item.href && !item.disabled ? (
              item.href.startsWith('#') ? (
                <a
                  className={cls}
                  href={item.href}
                  aria-current={item.active ? 'page' : undefined}
                >
                  {inner}
                </a>
              ) : (
                <LocaleLink
                  className={cls}
                  to={item.href}
                  aria-current={item.active ? 'page' : undefined}
                >
                  {inner}
                </LocaleLink>
              )
            ) : (
              <button
                type="button"
                className={cls}
                aria-pressed={item.active}
                disabled={item.disabled}
                onClick={item.onSelect}
              >
                {inner}
              </button>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/**
 * The horizontal highlighted item at the top of the right pane.
 *
 * Deliberately the same shape as the home page hero: an accent left rule, a
 * kicker, a large title, a verdict line, and the score — so the most important
 * item on any page reads identically.
 */
export function FeatureBlock({
  kicker,
  title,
  verdict,
  score,
  meta,
  href,
  cta,
}: {
  kicker: string
  title: string
  verdict: string
  score?: number
  meta?: string
  href: string
  cta: string
}) {
  return (
    <LocaleLink className="split-feature" to={href}>
      <div className="split-feature__body">
        <span className="split-feature__kicker">{kicker}</span>
        <span className="split-feature__title">{title}</span>
        <p className="split-feature__verdict">{verdict}</p>
        {meta && <span className="split-feature__meta">{meta}</span>}
        <span className="split-feature__cta">{cta} →</span>
      </div>
      {score != null && (
        <div className="split-feature__score">
          <span className="split-feature__scoreNum">{score.toFixed(1)}</span>
          <span className="split-feature__scoreOf">/ 5</span>
        </div>
      )}
    </LocaleLink>
  )
}
