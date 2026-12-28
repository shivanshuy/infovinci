/**
 * The footer's divider: a rule threaded through small circular badges.
 *
 * The footer used to separate its content from the copyright line with a plain
 * hairline. This replaces that line with one that carries drawings, in the same
 * hand as the rest of the site: an ink outline, flat fills, and a pale sky disc
 * behind each subject.
 *
 * The subjects are the things this site is actually about — a review card, a
 * guide, a chip, a cloud, a plug, a lens — rather than arbitrary animals. A
 * decorative row is still a place to say what the site is.
 *
 * The line is drawn by the wrapper (`::before`/`::after` on the flex row), not
 * inside the SVG, so it stays a true hairline at every size and sits behind the
 * discs rather than between them.
 */

const INK = '#121212'
const ORANGE = '#ee701e'
const SKY = '#afdff9'
const WHITE = '#ffffff'
const BUTTER = '#ffe3a3'
const BLUSH = '#f7b3a4'
const PAPER = '#f8f7fa'

function stroke(width = 1.4) {
  return {
    stroke: INK,
    strokeWidth: width,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
}

/** One badge: a sky disc with a drawing inside it. */
function Badge({
  children,
  label,
}: {
  children: React.ReactNode
  label: string
}) {
  return (
    <svg viewBox="0 0 40 40" role="img" aria-label={label} className="footer-badge">
      {/* Slightly irregular disc, so it reads as drawn rather than punched. */}
      <path
        d="M20 2.5c9.6 0 17.5 7.7 17.5 17.5S29.6 37.5 20 37.5 2.5 29.6 2.5 20 10.4 2.5 20 2.5Z"
        fill={SKY}
        {...stroke(1.6)}
      />
      {children}
    </svg>
  )
}

/* Each drawing is kept to a few strokes: at 34px on screen, more detail turns
 * to mush, and the row reads as texture rather than as objects. */

function ReviewBadge() {
  return (
    <Badge label="A review card">
      <rect x="11" y="9" width="18" height="22" rx="2.5" fill={WHITE} {...stroke(1.5)} />
      <path d="M15 15h10M15 19h10M15 23h6" {...stroke(1.2)} />
      <circle cx="24" cy="26" r="3.6" fill={ORANGE} {...stroke(1.2)} />
    </Badge>
  )
}

function GuideBadge() {
  return (
    <Badge label="An open guide">
      <path
        d="M20 12h7c1.4 0 2.2.8 2.2 2v14c0-1.2-.8-2-2.2-2h-7Z"
        fill={WHITE}
        {...stroke(1.5)}
      />
      <path
        d="M20 12h-7c-1.4 0-2.2.8-2.2 2v14c0-1.2.8-2 2.2-2h7Z"
        fill={PAPER}
        {...stroke(1.5)}
      />
      <path d="M13 17h4M13 21h4M23 17h4M23 21h4" {...stroke(1.1)} />
    </Badge>
  )
}

function ChipBadge() {
  return (
    <Badge label="A processor chip">
      <rect x="12" y="12" width="16" height="16" rx="2" fill={WHITE} {...stroke(1.5)} />
      <rect x="16.5" y="16.5" width="7" height="7" rx="1" fill={ORANGE} {...stroke(1.2)} />
      <path
        d="M16 12V8M20 12V8M24 12V8M16 32v-4M20 32v-4M24 32v-4M12 16H8M12 20H8M12 24H8M32 16h-4M32 20h-4M32 24h-4"
        {...stroke(1.2)}
      />
    </Badge>
  )
}

function CloudBadge() {
  return (
    <Badge label="A cloud server">
      <path
        d="M14 26h13c3 0 5-2 5-4.5S30 17 27 17c-.4-3-3-5.2-6-5.2-3.4 0-6.2 2.6-6.4 6C12 18 10 20 10 22.5S11.5 26 14 26Z"
        fill={WHITE}
        {...stroke(1.5)}
      />
      <path d="M17 29h6" {...stroke(1.2)} />
    </Badge>
  )
}

function PlugBadge() {
  return (
    <Badge label="A power plug">
      <path d="M20 8v9" {...stroke(1.5)} />
      <rect x="15" y="17" width="10" height="9" rx="2" fill={BUTTER} {...stroke(1.5)} />
      <path d="M18 26v4M22 26v4" {...stroke(1.4)} />
      <circle cx="20" cy="21.5" r="1.6" fill={INK} />
    </Badge>
  )
}

function LensBadge() {
  return (
    <Badge label="A magnifier">
      <circle cx="18" cy="18" r="8" fill={WHITE} {...stroke(1.5)} />
      <circle cx="18" cy="18" r="4" fill={BLUSH} {...stroke(1.1)} />
      <path d="M24 24l6 6" {...stroke(2)} />
    </Badge>
  )
}

/**
 * The row itself.
 *
 * `role="presentation"` rather than a list: this is decoration between two
 * blocks of content, and a screen reader announcing six icons between the links
 * and the copyright line would be noise. The badges keep their own `aria-label`
 * so they are still inspectable, but the row is not a landmark.
 */
export function FooterDivider() {
  return (
    <div className="footer-divider" role="presentation">
      <ReviewBadge />
      <GuideBadge />
      <ChipBadge />
      <CloudBadge />
      <PlugBadge />
      <LensBadge />
    </div>
  )
}
