import { Component, type ErrorInfo, type ReactNode } from 'react'
import { useT } from '../i18n/I18nProvider'
import { LocaleLink } from './LocaleLink'

/**
 * Loading, error, and status surfaces.
 *
 * Three rules these follow:
 *  1. Never show a bare spinner with no context — say what is loading.
 *  2. Never show a raw exception. An error states what happened and the next
 *     action, in one sentence.
 *  3. Skeletons match the real layout, so nothing jumps when data arrives.
 */

/* —— Skeleton primitives —— */

export function Skeleton({
  width = '100%',
  height = '1rem',
  radius = '2px',
}: {
  width?: string
  height?: string
  radius?: string
}) {
  return (
    <span
      className="ui-skeleton"
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  )
}

/** Placeholder shaped like the price table, to prevent layout shift. */
export function TableSkeleton({ rows = 3 }: { rows?: number }) {
  const t = useT()
  return (
    <div className="aff-table-wrap" aria-busy="true" aria-live="polite">
      <span className="visually-hidden">{t('state.loadingPrices')}</span>
      <div className="ui-skeleton-table">
        {Array.from({ length: rows }).map((_, i) => (
          <div className="ui-skeleton-row" key={i}>
            <Skeleton width="9rem" height="0.9rem" />
            <Skeleton width="5rem" height="0.9rem" />
            <Skeleton width="4rem" height="0.9rem" />
            <Skeleton width="5.5rem" height="1.6rem" radius="3px" />
          </div>
        ))}
      </div>
    </div>
  )
}

/** Placeholder for a grid of cards. */
export function CardSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="ui-grid" aria-hidden="true">
      {Array.from({ length: count }).map((_, i) => (
        <div className="ui-card" key={i}>
          <Skeleton width="4rem" height="0.6rem" />
          <div style={{ height: '0.4rem' }} />
          <Skeleton width="80%" height="1rem" />
          <div style={{ height: '0.4rem' }} />
          <Skeleton width="100%" height="0.7rem" />
          <div style={{ height: '0.25rem' }} />
          <Skeleton width="60%" height="0.7rem" />
        </div>
      ))}
    </div>
  )
}

/* —— Loading with context —— */

export function Loading({ label }: { label?: string }) {
  const t = useT()
  return (
    <div className="ui-loading" role="status" aria-live="polite">
      <span className="ui-loading__bar" aria-hidden="true" />
      <span className="ui-loading__label">{label ?? t('state.loading')}</span>
    </div>
  )
}

/* —— Error state —— */

export function ErrorState({
  title,
  body,
  action,
  onRetry,
}: {
  title?: string
  body?: string
  action?: { label: string; to: string }
  onRetry?: () => void
}) {
  const t = useT()
  return (
    <div className="ui-error" role="alert">
      <p className="ui-error__title">{title ?? t('state.error.title')}</p>
      <p className="ui-error__body">{body ?? t('state.error.body')}</p>
      <div className="ui-error__actions">
        {onRetry && (
          <button type="button" className="aff-cta" onClick={onRetry}>
            {t('state.error.retry')}
          </button>
        )}
        {action && (
          <LocaleLink className="aff-cta aff-cta--ghost" to={action.to}>
            {action.label}
          </LocaleLink>
        )}
      </div>
    </div>
  )
}

/** Small inline notice, used when part of a page degraded but the rest works. */
export function InlineNotice({
  children,
  tone = 'info',
}: {
  children: ReactNode
  tone?: 'info' | 'warn'
}) {
  return (
    <p className={`ui-notice${tone === 'warn' ? ' ui-notice--warn' : ''}`} role="status">
      {children}
    </p>
  )
}

/* —— Empty state with a next action —— */

export function NoResults({
  query,
  onClear,
}: {
  query: string
  onClear?: () => void
}) {
  const t = useT()
  return (
    <div className="ui-empty" role="status">
      <p>{t('state.noResults', { query })}</p>
      {onClear && (
        <button type="button" className="aff-cta aff-cta--ghost" onClick={onClear}>
          {t('state.clearSearch')}
        </button>
      )}
    </div>
  )
}

/* —— Stale data warning —— */

/**
 * Warns when a price is older than `maxDays`.
 *
 * Stale prices are how affiliate accounts get terminated, so this is a
 * correctness guard, not decoration.
 */
export function StaleWarning({ date, maxDays = 30 }: { date: string; maxDays?: number }) {
  const t = useT()
  const ageMs = Date.now() - new Date(date).getTime()
  const ageDays = Math.floor(ageMs / 86_400_000)
  if (!Number.isFinite(ageDays) || ageDays <= maxDays) return null
  return (
    <InlineNotice tone="warn">{t('state.stale', { days: ageDays, date })}</InlineNotice>
  )
}

/* —— Error boundary —— */

type BoundaryState = { error: Error | null }

/**
 * Catches render errors so one broken component cannot blank the whole site.
 *
 * Class component because React only supports error boundaries this way.
 */
export class ErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  BoundaryState
> {
  state: BoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): BoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Log for the developer; never render the raw message to the reader.
    console.error('Render error:', error, info.componentStack)
  }

  reset = () => this.setState({ error: null })

  render() {
    if (this.state.error) {
      if (this.props.fallback) return this.props.fallback
      return (
        <div className="page">
          <ErrorState onRetry={this.reset} />
        </div>
      )
    }
    return this.props.children
  }
}
