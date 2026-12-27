/**
 * Illustrations for the SEO guide.
 *
 * Same hand as `src/ui/playful.tsx`: thin ink outlines, flat fills, and a pale
 * sky halo. Every figure is inline SVG rather than a bitmap, so it inherits the
 * theme colours through CSS custom properties and stays sharp on a phone.
 *
 * The palette is fixed rather than theme-derived on purpose. These are drawings
 * of objects — a browser window, a crawler, a search result — and an orange
 * accent on white reads the same in both themes. Where a figure needs to sit on
 * the page background it uses `currentColor` instead.
 */

const INK = '#121212'
const ORANGE = '#ee701e'
const ORANGE_DEEP = '#d9671d'
const SKY = '#afdff9'
const SKY_DEEP = '#7cc9ef'
const WHITE = '#ffffff'
const MINT = '#7cc9ef'
const BLUSH = '#f7b3a4'
const PAPER = '#f8f7fa'

/**
 * Label sizes, in viewBox units.
 *
 * These were 7–9 before the mobile pass. At a 390px viewport the drawings scale
 * by about 0.63, so an 8-unit label painted at 5 CSS pixels — present, and
 * unreadable. The floor is 12 units, which keeps the smallest text near 11px on
 * a phone and still sits comfortably inside the 480-unit canvas at desktop size.
 *
 * `LABEL` is a section name, `TINY` is an annotation, and `BODY` is a filename
 * or list item.
 */
const LABEL = 16
const BODY = 14
const TINY = 12

/** Thin outline every shape shares, so the set reads as one hand. */
function stroke(width = 1.5) {
  const thin = width > 1.6 ? Math.max(0.9, width * 0.45) : width
  return {
    stroke: INK,
    strokeWidth: thin,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
}

type FigureProps = { caption?: string; className?: string }

/**
 * Wraps a drawing with its caption, using the guide's figure styling.
 *
 * The white plate is deliberate. These drawings use fixed ink and flat fills so
 * they read the same in both themes, and that only works if they sit on a light
 * surface — in the dark theme the page background is #1f2937, which would put
 * #121212 labels at roughly 1.5:1 contrast. `HeroScene` and the rest of the site
 * illustrations paint the same plate for the same reason.
 */
function Figure({
  children,
  caption,
  label,
  viewBox,
  className = '',
}: {
  children: React.ReactNode
  caption?: string
  label: string
  viewBox: string
  className?: string
}) {
  const [width, height] = viewBox.split(' ').slice(2).map(Number)
  return (
    <figure className={`seo-fig ${className}`}>
      <div className="seo-fig__scroll">
        <svg viewBox={viewBox} role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
          <rect x={0} y={0} width={width} height={height} fill={WHITE} stroke="none" />
          {children}
        </svg>
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}

/* ————————————————————————————————————————————————
 * 1 · The three foundations, as three stacked layers.
 * ———————————————————————————————————————————————— */

export function ThreeFoundations({ caption }: FigureProps) {
  const layers = [
    { y: 18, label: 'Technical', detail: 'crawlable · indexable · fast', fill: SKY },
    { y: 66, label: 'On-page', detail: 'title · canonical · links', fill: PAPER },
    { y: 114, label: 'Content', detail: 'reviews · comparisons · guides', fill: ORANGE },
  ]
  return (
    <Figure
      viewBox="0 0 420 190"
      label="Three stacked layers labelled Technical, On-page, and Content, building on each other"
      caption={caption}
    >
      {layers.map((layer, i) => (
        <g key={layer.label}>
          <rect
            x={54}
            y={layer.y}
            width={312}
            height={40}
            rx={3}
            fill={layer.fill}
            {...stroke(1.4)}
          />
          <text
            x={70}
            y={layer.y + 18}
            fontFamily="Outfit, system-ui, sans-serif"
            fontSize={18}
            fontWeight={700}
            fill={i === 2 ? WHITE : INK}
          >
            {layer.label}
          </text>
          <text
            x={70}
            y={layer.y + 32}
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontSize={BODY}
            fill={i === 2 ? WHITE : '#5c5c5c'}
          >
            {layer.detail}
          </text>
          {i < layers.length - 1 ? (
            <path d={`M210 ${layer.y + 40} v 8`} {...stroke(1.4)} strokeDasharray="3 3" />
          ) : null}
        </g>
      ))}
      <path d="M40 22 v 128" {...stroke(1.4)} />
      <path d="M36 22 l 8 0 M36 150 l 8 0" {...stroke(1.4)} />
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 2 · Empty root vs. prerendered HTML.
 * ———————————————————————————————————————————————— */

export function EmptyShellVsPrerendered({ caption }: FigureProps) {
  return (
    <Figure
      viewBox="0 0 460 210"
      label="Two browser responses side by side: one containing only an empty root div, the other containing the finished article HTML"
      caption={caption}
    >
      {/* Left: the empty shell */}
      <rect x={12} y={26} width={200} height={150} rx={5} fill={WHITE} {...stroke(1.5)} />
      <path d="M12 48 h200" {...stroke(1.3)} />
      <circle cx={26} cy={37} r={3.2} fill={BLUSH} {...stroke(0.9)} />
      <circle cx={38} cy={37} r={3.2} fill={ORANGE} {...stroke(0.9)} />
      <circle cx={50} cy={37} r={3.2} fill={SKY_DEEP} {...stroke(0.9)} />
      <text
        x={24}
        y={70}
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize={BODY}
        fill="#5c5c5c"
      >
        {'<div id="root">'}
      </text>
      <rect x={34} y={82} width={156} height={70} rx={3} fill={PAPER} stroke={INK} strokeWidth={0.9} strokeDasharray="4 3" />
      <text
        x={112}
        y={122}
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize={TINY}
        fill="#9a9a9a"
      >
        empty
      </text>
      <text
        x={24}
        y={166}
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize={BODY}
        fill="#5c5c5c"
      >
        {'</div>'}
      </text>
      <text
        x={112}
        y={196}
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize={TINY}
        fontWeight={700}
        fill={ORANGE_DEEP}
      >
        CLIENT RENDERED
      </text>

      {/* Right: prerendered */}
      <rect x={248} y={26} width={200} height={150} rx={5} fill={WHITE} {...stroke(1.5)} />
      <path d="M248 48 h200" {...stroke(1.3)} />
      <circle cx={262} cy={37} r={3.2} fill={BLUSH} {...stroke(0.9)} />
      <circle cx={274} cy={37} r={3.2} fill={ORANGE} {...stroke(0.9)} />
      <circle cx={286} cy={37} r={3.2} fill={SKY_DEEP} {...stroke(0.9)} />
      <text x={260} y={66} fontFamily="Outfit, system-ui, sans-serif" fontSize={BODY} fontWeight={700} fill={INK}>
        Best budget headphones
      </text>
      <rect x={260} y={74} width={132} height={4} rx={2} fill={PAPER} stroke="none" />
      <rect x={260} y={82} width={176} height={4} rx={2} fill={PAPER} stroke="none" />
      <rect x={260} y={90} width={104} height={4} rx={2} fill={PAPER} stroke="none" />
      <rect x={260} y={104} width={44} height={30} rx={2} fill={SKY} {...stroke(1)} />
      <rect x={312} y={104} width={44} height={30} rx={2} fill={SKY} {...stroke(1)} />
      <rect x={364} y={104} width={44} height={30} rx={2} fill={SKY} {...stroke(1)} />
      <rect x={260} y={144} width={78} height={16} rx={2} fill={ORANGE} {...stroke(1)} />
      <text x={299} y={155} textAnchor="middle" fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill={WHITE}>
        READ REVIEW
      </text>
      <text
        x={348}
        y={196}
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize={TINY}
        fontWeight={700}
        fill={ORANGE_DEEP}
      >
        PRERENDERED
      </text>

      <path d="M222 100 h 16" {...stroke(1.4)} />
      <path d="M232 96 l 6 4 -6 4" {...stroke(1.4)} fill="none" />
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 3 · Three rendering strategies compared.
 * ———————————————————————————————————————————————— */

export function RenderingStrategies({ caption }: FigureProps) {
  const rows = [
    { key: 'CSR', sub: 'browser draws it', x: 24, tone: BLUSH, delay: true },
    { key: 'SSR', sub: 'server draws it', x: 168, tone: SKY, delay: false },
    { key: 'SSG', sub: 'build draws it', x: 312, tone: ORANGE, delay: false },
  ]
  return (
    <Figure
      viewBox="0 0 480 168"
      label="Three columns comparing client rendering, server rendering, and build-time prerendering"
      caption={caption}
    >
      {rows.map((row) => (
        <g key={row.key}>
          <rect x={row.x} y={20} width={144} height={104} rx={4} fill={WHITE} {...stroke(1.4)} />
          <rect x={row.x} y={20} width={144} height={22} rx={4} fill={row.tone} {...stroke(1.4)} />
          <text
            x={row.x + 72}
            y={36}
            textAnchor="middle"
            fontFamily="Outfit, system-ui, sans-serif"
            fontSize={LABEL}
            fontWeight={700}
            fill={row.key === 'SSG' ? WHITE : INK}
          >
            {row.key}
          </text>
          <text
            x={row.x + 72}
            y={58}
            textAnchor="middle"
            fontFamily="'IBM Plex Mono', ui-monospace, monospace"
            fontSize={TINY}
            fill="#5c5c5c"
          >
            {row.sub}
          </text>
          {/* The response box: small for CSR, full for the other two. */}
          {row.delay ? (
            <>
              <rect
                x={row.x + 40}
                y={70}
                width={64}
                height={40}
                rx={2}
                fill={PAPER}
                stroke={INK}
                strokeWidth={0.9}
                strokeDasharray="4 3"
              />
              <text
                x={row.x + 72}
                y={94}
                textAnchor="middle"
                fontFamily="'IBM Plex Mono', ui-monospace, monospace"
                fontSize={TINY}
                fill="#9a9a9a"
              >
                empty
              </text>
            </>
          ) : (
            <>
              <rect x={row.x + 14} y={70} width={116} height={40} rx={2} fill={PAPER} {...stroke(1)} />
              <rect x={row.x + 22} y={78} width={62} height={3.5} rx={1.75} fill={INK} stroke="none" opacity={0.55} />
              <rect x={row.x + 22} y={86} width={96} height={3} rx={1.5} fill={INK} stroke="none" opacity={0.25} />
              <rect x={row.x + 22} y={93} width={84} height={3} rx={1.5} fill={INK} stroke="none" opacity={0.25} />
              <rect x={row.x + 22} y={100} width={44} height={4} rx={2} fill={row.tone} stroke="none" />
            </>
          )}
        </g>
      ))}
      <text
        x={240}
        y={148}
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize={BODY}
        fontWeight={700}
        fill={ORANGE_DEEP}
      >
        AFFILIATE SITES: PRERENDER
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 4 · What a crawler should find in the response.
 * ———————————————————————————————————————————————— */

export function CrawlerChecklist({ caption }: FigureProps) {
  const items = [
    'page title',
    'meta description',
    'one main heading',
    'body content',
    'canonical URL',
    'internal links',
  ]
  return (
    <Figure
      viewBox="0 0 440 190"
      label="A terminal response with a checklist of the six things a crawler should find: title, description, heading, content, canonical, and internal links"
      caption={caption}
    >
      <rect x={16} y={16} width={408} height={158} rx={5} fill={WHITE} {...stroke(1.5)} />
      <rect x={16} y={16} width={408} height={26} rx={5} fill={PAPER} {...stroke(1.4)} />
      <circle cx={32} cy={29} r={3.2} fill={BLUSH} {...stroke(0.9)} />
      <circle cx={44} cy={29} r={3.2} fill={ORANGE} {...stroke(0.9)} />
      <circle cx={56} cy={29} r={3.2} fill={SKY_DEEP} {...stroke(0.9)} />
      <text
        x={76}
        y={33}
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize={BODY}
        fill="#5c5c5c"
      >
        curl -L https://your-site.example/
      </text>

      {items.map((item, i) => {
        const col = i % 2
        const row = Math.floor(i / 2)
        const x = 34 + col * 196
        const y = 62 + row * 34
        return (
          <g key={item}>
            <circle cx={x + 7} cy={y + 4} r={7} fill={SKY} {...stroke(1.1)} />
            <path d={`M${x + 3.6} ${y + 4} l 2.4 2.6 4-5`} fill="none" {...stroke(1.5)} />
            <text
              x={x + 22}
              y={y + 8}
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              fontSize={BODY}
              fill={INK}
            >
              {item}
            </text>
          </g>
        )
      })}
      <text
        x={220}
        y={164}
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize={TINY}
        fill="#5c5c5c"
      >
        if the body is empty, JavaScript is drawing the page
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 5 · Where the metadata lands.
 * ———————————————————————————————————————————————— */

export function MetadataAnatomy({ caption }: FigureProps) {
  return (
    <Figure
      viewBox="0 0 440 200"
      label="A page head and body, with the title, description, canonical, and heading labelled"
      caption={caption}
    >
      <rect x={16} y={14} width={408} height={82} rx={4} fill={PAPER} {...stroke(1.4)} />
      <text x={30} y={32} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={BODY} fill={ORANGE_DEEP} fontWeight={700}>
        {'<head>'}
      </text>
      <text x={44} y={50} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill={INK}>
        {'<title>Best Budget Headphones | DealNest</title>'}
      </text>
      <text x={44} y={64} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill={INK}>
        {'<meta name="description" content="Compare…">'}
      </text>
      <text x={44} y={78} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill={INK}>
        {'<link rel="canonical" href="/reviews/…">'}
      </text>
      <text x={30} y={92} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={BODY} fill={ORANGE_DEEP} fontWeight={700}>
        {'</head>'}
      </text>

      <path d="M220 96 v 12" {...stroke(1.3)} strokeDasharray="3 3" />

      <rect x={16} y={110} width={408} height={76} rx={4} fill={WHITE} {...stroke(1.4)} />
      <text x={30} y={128} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={BODY} fill={ORANGE_DEEP} fontWeight={700}>
        {'<body>'}
      </text>
      <text x={44} y={148} fontFamily="Outfit, system-ui, sans-serif" fontSize={18} fontWeight={700} fill={INK}>
        Best Budget Headphones
      </text>
      <text x={44} y={162} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        {'<h1> — exactly one per page'}
      </text>
      <text x={44} y={176} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        {'<a href="/reviews/…"> — crawlable internal links'}
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 6 · Build output shape.
 * ———————————————————————————————————————————————— */

export function PrerenderOutput({ caption }: FigureProps) {
  const tree = [
    { depth: 0, name: 'dist/', note: '' },
    { depth: 1, name: 'index.html', note: 'home' },
    { depth: 1, name: 'reviews/', note: '' },
    { depth: 2, name: 'index.html', note: 'hub' },
    { depth: 2, name: 'budget-headphones/', note: '' },
    { depth: 3, name: 'index.html', note: 'review' },
    { depth: 1, name: 'guides/', note: '' },
    { depth: 2, name: 'index.html', note: 'index' },
  ]
  return (
    <Figure
      viewBox="0 0 420 190"
      label="A build output folder tree, with one index.html per route"
      caption={caption}
    >
      <rect x={16} y={14} width={388} height={162} rx={5} fill={WHITE} {...stroke(1.5)} />
      {tree.map((node, i) => {
        const y = 38 + i * 19
        const x = 34 + node.depth * 18
        const isFile = node.name.endsWith('.html')
        return (
          <g key={`${node.name}-${i}`}>
            {isFile ? (
              <>
                <path
                  d={`M${x} ${y - 8} h 8 l 3 3 v 8 h -11 z`}
                  fill={ORANGE}
                  {...stroke(1)}
                />
              </>
            ) : (
              <path d={`M${x} ${y - 8} h 11 v 9 h -11 z`} fill={SKY} {...stroke(1)} />
            )}
            <text
              x={x + 17}
              y={y}
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              fontSize={BODY}
              fill={INK}
            >
              {node.name}
            </text>
            {node.note ? (
              <text
                x={200}
                y={y}
                fontFamily="'IBM Plex Mono', ui-monospace, monospace"
                fontSize={TINY}
                fill="#9a9a9a"
              >
                {node.note}
              </text>
            ) : null}
          </g>
        )
      })}
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 7 · Sitemap and robots.txt relationship.
 * ———————————————————————————————————————————————— */

export function SitemapAndRobots({ caption }: FigureProps) {
  return (
    <Figure
      viewBox="0 0 460 200"
      label="A crawler reading robots.txt, then the sitemap, then fetching each listed URL"
      caption={caption}
    >
      {/* Crawler */}
      <circle cx={54} cy={52} r={22} fill={SKY} {...stroke(1.5)} />
      <circle cx={48} cy={48} r={3.2} fill={INK} stroke="none" />
      <circle cx={60} cy={48} r={3.2} fill={INK} stroke="none" />
      <path d="M46 60 q 8 6 16 0" fill="none" {...stroke(1.4)} />
      <path d="M54 30 v -8" {...stroke(1.3)} />
      <circle cx={54} cy={20} r={2.6} fill={ORANGE} {...stroke(1)} />
      <text x={54} y={90} textAnchor="middle" fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        CRAWLER
      </text>

      {/* robots.txt */}
      <rect x={110} y={34} width={104} height={44} rx={3} fill={WHITE} {...stroke(1.3)} />
      <text x={120} y={50} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fontWeight={700} fill={ORANGE_DEEP}>
        robots.txt
      </text>
      <text x={120} y={62} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        Allow: /
      </text>
      <text x={120} y={71} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        Sitemap: …
      </text>
      <path d="M78 52 h 28" {...stroke(1.3)} />
      <path d="M100 48 l 6 4 -6 4" {...stroke(1.3)} fill="none" />

      {/* sitemap.xml */}
      <rect x={110} y={96} width={104} height={44} rx={3} fill={WHITE} {...stroke(1.3)} />
      <text x={120} y={112} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fontWeight={700} fill={ORANGE_DEEP}>
        sitemap.xml
      </text>
      <text x={120} y={124} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        {'<loc> × 44'}
      </text>
      <text x={120} y={133} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        canonical URLs only
      </text>
      <path d="M78 60 v 58 h 28" {...stroke(1.3)} fill="none" />
      <path d="M100 114 l 6 4 -6 4" {...stroke(1.3)} fill="none" />

      {/* pages */}
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={272} y={30 + i * 52} width={140} height={38} rx={3} fill={WHITE} {...stroke(1.3)} />
          <rect x={282} y={40 + i * 52} width={54} height={3.5} rx={1.75} fill={INK} stroke="none" opacity={0.5} />
          <rect x={282} y={49 + i * 52} width={104} height={3} rx={1.5} fill={INK} stroke="none" opacity={0.22} />
          <rect x={282} y={56 + i * 52} width={78} height={3} rx={1.5} fill={INK} stroke="none" opacity={0.22} />
          <path d={`M214 ${118} h 24 v ${-60 + i * 52} h 26`} {...stroke(1.1)} fill="none" strokeDasharray="3 3" />
        </g>
      ))}
      <text x={342} y={186} textAnchor="middle" fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        must return 200, not a redirect
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 8 · Canonical consolidation.
 * ———————————————————————————————————————————————— */

export function CanonicalConsolidation({ caption }: FigureProps) {
  return (
    <Figure
      viewBox="0 0 460 200"
      label="Three duplicate URLs pointing their canonical at one preferred URL"
      caption={caption}
    >
      {[
        { y: 26, text: '/reviews/budget-headphones?ref=home' },
        { y: 72, text: '/reviews/budget-headphones?utm=x' },
        { y: 118, text: '/reviews/Budget-Headphones' },
      ].map((dup) => (
        <g key={dup.text}>
          <rect x={16} y={dup.y} width={168} height={30} rx={3} fill={WHITE} {...stroke(1.2)} />
          <text x={26} y={dup.y + 19} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
            {dup.text}
          </text>
          <path
            d={`M188 ${dup.y + 15} h 26 q 10 0 10 -6`}
            {...stroke(1.2)}
            fill="none"
            strokeDasharray="3 3"
          />
        </g>
      ))}

      <rect x={262} y={54} width={182} height={62} rx={4} fill={ORANGE} {...stroke(1.5)} />
      <text x={276} y={78} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill={WHITE} opacity={0.85}>
        CANONICAL
      </text>
      <text x={276} y={94} fontFamily="Outfit, system-ui, sans-serif" fontSize={TINY} fontWeight={700} fill={WHITE}>
        /reviews/budget-headphones
      </text>
      <text x={276} y={108} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill={WHITE} opacity={0.85}>
        one URL, all signals
      </text>

      <text x={230} y={150} textAnchor="middle" fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        the canonical must be fetchable
      </text>
      <text x={230} y={164} textAnchor="middle" fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill={ORANGE_DEEP} fontWeight={700}>
        a robots.txt block hides it
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 9 · Structured data feeding a search result.
 * ———————————————————————————————————————————————— */

export function StructuredDataToResult({ caption }: FigureProps) {
  return (
    <Figure
      viewBox="0 0 460 200"
      label="JSON-LD fields on the left producing star rating and breadcrumb display in a search result on the right"
      caption={caption}
    >
      <rect x={12} y={18} width={186} height={148} rx={4} fill={PAPER} {...stroke(1.3)} />
      <text x={24} y={36} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fontWeight={700} fill={ORANGE_DEEP}>
        JSON-LD
      </text>
      {[
        '"@type": "Review"',
        '"itemReviewed": "…"',
        '"ratingValue": 4.5',
        '"author": "Infovinci"',
        '"datePublished": "…"',
      ].map((line, i) => (
        <text
          key={line}
          x={24}
          y={54 + i * 15}
          fontFamily="'IBM Plex Mono', ui-monospace, monospace"
          fontSize={TINY}
          fill={INK}
        >
          {line}
        </text>
      ))}

      <path d="M204 92 h 20" {...stroke(1.3)} />
      <path d="M218 88 l 6 4 -6 4" {...stroke(1.3)} fill="none" />

      <rect x={232} y={18} width={216} height={148} rx={4} fill={WHITE} {...stroke(1.4)} />
      <text x={244} y={40} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#3b7d3b">
        your-site.example › reviews
      </text>
      <text x={244} y={58} fontFamily="Outfit, system-ui, sans-serif" fontSize={LABEL} fontWeight={700} fill="#1a3a8f">
        Best Budget Headphones
      </text>
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          transform={`translate(${244 + i * 13} 66)`}
          d="m5 0 1.5 3.2 3.5.4-2.6 2.4.7 3.4L5 7.8 1.9 9.4l.7-3.4L0 3.6l3.5-.4Z"
          fill={ORANGE}
          stroke={INK}
          strokeWidth={0.5}
        />
      ))}
      <text x={312} y={76} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        Rating: 4.5
      </text>
      <rect x={244} y={88} width={186} height={3} rx={1.5} fill={INK} stroke="none" opacity={0.2} />
      <rect x={244} y={96} width={168} height={3} rx={1.5} fill={INK} stroke="none" opacity={0.2} />
      <rect x={244} y={104} width={120} height={3} rx={1.5} fill={INK} stroke="none" opacity={0.2} />
      <text x={244} y={132} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill={ORANGE_DEEP} fontWeight={700}>
        must match the visible page
      </text>
      <text x={244} y={146} fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        fake ratings get penalised
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 10 · Core Web Vitals.
 * ———————————————————————————————————————————————— */

export function CoreWebVitals({ caption }: FigureProps) {
  const metrics = [
    { key: 'LCP', label: 'largest element paints', bar: 0.86, tone: ORANGE },
    { key: 'INP', label: 'responds to a tap', bar: 0.62, tone: SKY_DEEP },
    { key: 'CLS', label: 'nothing jumps', bar: 0.2, tone: MINT },
  ]
  return (
    <Figure
      viewBox="0 0 440 180"
      label="Three Core Web Vitals meters: largest contentful paint, interaction to next paint, and cumulative layout shift"
      caption={caption}
    >
      {metrics.map((m, i) => {
        const y = 24 + i * 50
        return (
          <g key={m.key}>
            <text
              x={24}
              y={y + 14}
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              fontSize={LABEL}
              fontWeight={700}
              fill={INK}
            >
              {m.key}
            </text>
            <text
              x={24}
              y={y + 28}
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              fontSize={TINY}
              fill="#5c5c5c"
            >
              {m.label}
            </text>
            <rect x={150} y={y + 4} width={264} height={16} rx={2} fill={PAPER} {...stroke(1)} />
            <rect
              x={150}
              y={y + 4}
              width={264 * m.bar}
              height={16}
              rx={2}
              fill={m.tone}
              stroke={INK}
              strokeWidth={0.9}
            />
            {/* The "good" threshold marker. */}
            <path d={`M${150 + 264 * 0.75} ${y} v 24`} {...stroke(1.2)} strokeDasharray="3 2" />
          </g>
        )
      })}
      <text x={282} y={172} textAnchor="middle" fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        measure on a mid-range phone, not a laptop
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 11 · The click-to-commission funnel.
 * ———————————————————————————————————————————————— */

export function RevenueFunnel({ caption }: FigureProps) {
  const steps = [
    { label: 'impressions', width: 340, tone: SKY },
    { label: 'clicks', width: 260, tone: SKY_DEEP },
    { label: 'affiliate clicks', width: 176, tone: ORANGE },
    { label: 'conversions', width: 104, tone: ORANGE_DEEP },
    { label: 'revenue', width: 56, tone: INK },
  ]
  return (
    <Figure
      viewBox="0 0 440 210"
      label="A funnel narrowing from impressions to clicks to affiliate clicks to conversions to revenue"
      caption={caption}
    >
      {steps.map((step, i) => {
        const y = 20 + i * 36
        const x = (440 - step.width) / 2
        return (
          <g key={step.label}>
            <rect
              x={x}
              y={y}
              width={step.width}
              height={28}
              rx={2}
              fill={step.tone}
              {...stroke(1.3)}
            />
            <text
              x={220}
              y={y + 18}
              textAnchor="middle"
              fontFamily="'IBM Plex Mono', ui-monospace, monospace"
              fontSize={BODY}
              fontWeight={700}
              fill={i >= 3 ? WHITE : INK}
            >
              {step.label}
            </text>
          </g>
        )
      })}
      <text x={220} y={202} textAnchor="middle" fontFamily="'IBM Plex Mono', ui-monospace, monospace" fontSize={TINY} fill="#5c5c5c">
        fix the first stage that looks wrong
      </text>
    </Figure>
  )
}
