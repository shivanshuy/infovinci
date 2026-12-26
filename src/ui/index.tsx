import type { ReactNode } from 'react'
import { LocaleLink } from './LocaleLink'


/**
 * Primitive UI components.
 *
 * Every page should compose these rather than writing new markup, so a change
 * to spacing, focus rings, or responsive behaviour happens in one place. They
 * take no styling decisions of their own beyond the existing theme tokens.
 */

/* —— Layout —— */

export function Page({ children }: { children: ReactNode }) {
  return <div className="page">{children}</div>
}

export function Stack({
  children,
  gap = 'normal',
}: {
  children: ReactNode
  gap?: 'tight' | 'normal' | 'loose'
}) {
  return <div className={`ui-stack ui-stack--${gap}`}>{children}</div>
}

export function Row({
  children,
  wrap = true,
}: {
  children: ReactNode
  wrap?: boolean
}) {
  return <div className={`ui-row${wrap ? ' ui-row--wrap' : ''}`}>{children}</div>
}

/** Responsive auto-fill grid. */
export function Grid({
  children,
  min = '15rem',
}: {
  children: ReactNode
  min?: string
}) {
  return (
    <div className="ui-grid" style={{ ['--ui-grid-min' as string]: min }}>
      {children}
    </div>
  )
}

/* —— Typography —— */

export function Kicker({ children }: { children: ReactNode }) {
  return <span className="kicker">{children}</span>
}

export function PageTitle({ children }: { children: ReactNode }) {
  return <h1 className="aff-h1">{children}</h1>
}

export function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="aff-h2">{children}</h2>
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="aff-verdict">{children}</p>
}

export function Prose({ children }: { children: ReactNode }) {
  return <p className="aff-prose">{children}</p>
}

/* —— Surfaces —— */

export function Callout({
  label,
  children,
}: {
  label?: string
  children: ReactNode
}) {
  return (
    <div className="aff-callout">
      {label && <span className="aff-callout__label">{label}</span>}
      <div>{children}</div>
    </div>
  )
}

export function Card({
  children,
  accent = true,
  as = 'div',
  className,
}: {
  children: ReactNode
  accent?: boolean
  as?: 'div' | 'section'
  className?: string
}) {
  const Tag = as
  return (
    <Tag
      className={`ui-card${accent ? ' ui-card--accent' : ''}${
        className ? ` ${className}` : ''
      }`}
    >
      {children}
    </Tag>
  )
}

export function Badge({
  children,
  tone = 'neutral',
}: {
  children: ReactNode
  tone?: 'neutral' | 'accent'
}) {
  return (
    <span className={`aff-badge${tone === 'accent' ? ' aff-badge--best' : ''}`}>
      {children}
    </span>
  )
}

/* —— Actions —— */

export function ButtonLink({
  href,
  children,
  variant = 'solid',
  external = false,
  className = '',
}: {
  href: string
  children: ReactNode
  variant?: 'solid' | 'ghost'
  external?: boolean
  className?: string
}) {
  const cls = `aff-cta${variant === 'ghost' ? ' aff-cta--ghost' : ''}${
    className ? ` ${className}` : ''
  }`
  if (external) {
    return (
      <a className={cls} href={href} target="_blank" rel="noopener">
        {children}
      </a>
    )
  }
  return (
    <a className={cls} href={href}>
      {children}
    </a>
  )
}

/* —— Data —— */

export function SpecList({
  items,
}: {
  items: { label: string; value: ReactNode }[]
}) {
  return (
    <dl className="aff-specs">
      {items.map((item) => (
        <div className="aff-specs__pair" key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  )
}

export function LinkList({
  items,
}: {
  items: { label: string; to: string }[]
}) {
  return (
    <ul className="aff-links">
      {items.map((item) => (
        <li key={item.to}>
          <LocaleLink to={item.to}>{item.label}</LocaleLink>
        </li>
      ))}
    </ul>
  )
}

export function EmptyState({
  title,
  action,
}: {
  title: string
  action?: { label: string; to: string }
}) {
  return (
    <div className="ui-empty">
      <p>{title}</p>
      {action && (
        <LocaleLink className="aff-cta" to={action.to}>
          {action.label}
        </LocaleLink>
      )}
    </div>
  )
}
