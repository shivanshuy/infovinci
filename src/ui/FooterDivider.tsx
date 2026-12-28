/**
 * The footer's divider: a rule threaded through small circular badges.
 *
 * The footer used to separate its content from the copyright line with a plain
 * hairline. This replaces that line with one that carries drawings, in the same
 * hand as the rest of the site: an ink outline, flat fills, and a pale disc
 * behind each subject.
 *
 * The subjects are the things this site is actually about — a review card, a
 * guide, a chip, a cloud, a plug, a lens — rather than arbitrary animals. A
 * decorative row is still a place to say what the site is.
 *
 * The line is drawn by the wrapper (`::before`), not inside the SVG, so it stays
 * a true hairline at every size and sits behind the discs rather than between
 * them.
 *
 * Two things make the row feel drawn rather than stamped: each disc has its own
 * tilt, and the discs alternate through the palette instead of all being sky.
 * A row of identical blue circles at identical angles reads as a UI pattern; a
 * row that is slightly off-register reads as a sketch.
 */

const INK = '#121212'
const ORANGE = '#ee701e'
const SKY = '#afdff9'
const WHITE = '#ffffff'
const BUTTER = '#ffe3a3'
const BLUSH = '#f7b3a4'
const MINT = '#b6efd4'
const LILAC = '#d8d2f7'

function stroke(width = 1.4) {
  return {
    stroke: INK,
    strokeWidth: width,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
}

/** Disc fills, cycled so neighbouring badges never share a colour. */
const DISCS = [SKY, BUTTER, BLUSH, MINT, LILAC, SKY]

/** Per-badge tilt in degrees, alternating sign so the row has rhythm. */
const TILTS = [-7, 5, -4, 6, -5, 4]

/**
 * One badge: a disc with a drawing inside it.
 *
 * The viewBox is 48 units and the drawings use most of it, because the badge
 * renders at 44px on a desktop. At that size a 40-unit canvas left the subject
 * floating in a ring of empty colour; a 48-unit canvas with the drawing filling
 * it reads as an object in a frame rather than a dot on a plate.
 */
function Badge({
  children,
  label,
  index,
}: {
  children: React.ReactNode
  label: string
  index: number
}) {
  const tilt = TILTS[index % TILTS.length]
  const disc = DISCS[index % DISCS.length]
  return (
    <svg
      viewBox="0 0 48 48"
      role="img"
      aria-label={label}
      className="footer-badge"
      style={{ ['--tilt' as string]: `${tilt}deg` }}
    >
      {/* A deliberately uneven disc: two radii differ, so the circle reads as
          drawn by hand rather than punched by a machine. */}
      <path
        d="M24 2.2c12.4 0 21.6 9.6 21.6 21.8S36.4 45.8 24 45.8 2.4 36.2 2.4 24 11.6 2.2 24 2.2Z"
        fill={disc}
        {...stroke(1.9)}
      />
      {children}
    </svg>
  )
}

/*
 * Each drawing is still kept to a few strokes — at 44px on screen, more detail
 * turns to mush — but the shapes now fill the disc instead of sitting inside a
 * margin, and each carries one piece of colour so the row has life.
 */

function ReviewBadge({ index }: { index: number }) {
  return (
    <Badge label="A review card with a score" index={index}>
      <rect x="13" y="10" width="22" height="28" rx="3" fill={WHITE} {...stroke(1.8)} />
      <rect x="17" y="15" width="9" height="6" rx="1.5" fill={ORANGE} {...stroke(1.3)} />
      <path d="M29 17h3M29 20h3" {...stroke(1.3)} />
      <path d="M17 26h14M17 30h14M17 34h8" {...stroke(1.4)} />
    </Badge>
  )
}

function GuideBadge({ index }: { index: number }) {
  return (
    <Badge label="An open guide" index={index}>
      <path
        d="M24 14h9c1.7 0 2.7 1 2.7 2.4V36c0-1.4-1-2.4-2.7-2.4h-9Z"
        fill={WHITE}
        {...stroke(1.8)}
      />
      <path
        d="M24 14h-9c-1.7 0-2.7 1-2.7 2.4V36c0-1.4 1-2.4 2.7-2.4h9Z"
        fill={WHITE}
        {...stroke(1.8)}
      />
      <path d="M15.5 20h5M15.5 25h5M27.5 20h5M27.5 25h5" {...stroke(1.3)} />
      {/* Bookmark ribbon: the one splash of colour. */}
      <path d="M33 14v9l-3-2.2-3 2.2v-9Z" fill={ORANGE} {...stroke(1.3)} />
    </Badge>
  )
}

function ChipBadge({ index }: { index: number }) {
  return (
    <Badge label="A processor chip" index={index}>
      <path
        d="M16 12v-4M22 12v-4M28 12v-4M32 12v-4M16 40v-4M22 40v-4M28 40v-4M32 40v-4M12 16H8M12 22H8M12 28H8M12 32H8M40 16h-4M40 22h-4M40 28h-4M40 32h-4"
        {...stroke(1.6)}
      />
      <rect x="12" y="12" width="24" height="24" rx="3" fill={WHITE} {...stroke(1.9)} />
      <rect x="18" y="18" width="12" height="12" rx="2" fill={ORANGE} {...stroke(1.5)} />
      <path d="M21 24h6M24 21v6" {...stroke(1.4)} />
    </Badge>
  )
}

function CloudBadge({ index }: { index: number }) {
  return (
    <Badge label="A cloud server" index={index}>
      <path
        d="M16 32h16c3.6 0 6-2.4 6-5.4S35.6 21 32 21c-.5-3.6-3.6-6.2-7.2-6.2-4 0-7.4 3.1-7.6 7.2-2.8 0-5.2 2.4-5.2 5S14 32 16 32Z"
        fill={WHITE}
        {...stroke(1.9)}
      />
      <path d="M20 36h8" {...stroke(1.4)} />
      {/* Two little uplink arrows, so it reads as a server and not weather. */}
      <path d="M20 25v4M20 25l-2 2M20 25l2 2" {...stroke(1.3)} />
      <path d="M28 25v4M28 25l-2 2M28 25l2 2" {...stroke(1.3)} />
    </Badge>
  )
}

function PlugBadge({ index }: { index: number }) {
  return (
    <Badge label="A power plug" index={index}>
      <path d="M20 6v8M28 6v8" {...stroke(1.8)} />
      <rect x="15" y="14" width="18" height="14" rx="3" fill={BUTTER} {...stroke(1.9)} />
      <path d="M24 28v7" {...stroke(1.8)} />
      <path d="M24 35c0 3 4 3 4 6" fill="none" {...stroke(1.5)} />
      <circle cx="24" cy="21" r="2.4" fill={INK} />
    </Badge>
  )
}

function LensBadge({ index }: { index: number }) {
  return (
    <Badge label="A magnifier" index={index}>
      <circle cx="21" cy="21" r="11" fill={WHITE} {...stroke(1.9)} />
      <circle cx="21" cy="21" r="5.5" fill={BLUSH} {...stroke(1.4)} />
      {/* Highlight, so the glass reads as glass. */}
      <path d="M17.5 17.5a4 4 0 0 1 2.6-1.6" fill="none" {...stroke(1.3)} />
      <path d="M29 29l8 8" {...stroke(2.6)} />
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
      <ReviewBadge index={0} />
      <GuideBadge index={1} />
      <ChipBadge index={2} />
      <CloudBadge index={3} />
      <PlugBadge index={4} />
      <LensBadge index={5} />
    </div>
  )
}
