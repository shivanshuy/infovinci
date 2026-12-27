/**
 * Illustrations for the keyword research guide.
 *
 * Same hand as `src/article/seo/SeoFigures.tsx` and `src/ui/playful.tsx`: thin
 * ink outlines, flat fills, and a pale sky halo. Every figure is inline SVG
 * rather than a bitmap, so it stays sharp on a phone and ships no extra request.
 *
 * The palette is fixed rather than theme-derived on purpose. These are drawings
 * of objects — a search box, a tool window, a results page — and ink on white
 * reads the same in both themes. The white plate behind each figure is what
 * makes that work: on the dark theme's #1f2937 background, #121212 labels would
 * sit at roughly 1.5:1 contrast. `Figure` paints the plate for exactly that
 * reason, matching what the SEO guide already does.
 */

const INK = '#121212'
const ORANGE = '#ee701e'
const ORANGE_DEEP = '#d9671d'
const SKY = '#afdff9'
const SKY_DEEP = '#7cc9ef'
const WHITE = '#ffffff'
const BLUSH = '#f7b3a4'
const BUTTER = '#ffe3a3'
const PAPER = '#f8f7fa'
const GREY = '#5c5c5c'
const FAINT = '#9a9a9a'

/**
 * Label sizes, in viewBox units.
 *
 * At a 390px viewport these drawings scale by roughly 0.6, so a 12-unit label
 * paints near 7 CSS pixels — present, and unreadable. The floor here is 13,
 * which keeps annotations legible on a phone while still fitting the canvas at
 * desktop width. `LABEL` is a section name, `BODY` a normal label, `TINY` an
 * annotation.
 */
const LABEL = 17
const BODY = 14
const TINY = 13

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

const SANS = 'Outfit, system-ui, sans-serif'
const MONO = "'IBM Plex Mono', ui-monospace, monospace"

type FigureProps = { caption?: string; className?: string }

/**
 * Wraps a drawing with its caption, using the guide's figure styling.
 *
 * The white plate is deliberate and load-bearing — see the file header.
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
 * 1 · One topic, five phrasings.
 *
 * The point of the opening section: the same idea is reached through different
 * searches, and each search is a slightly different reader. Drawn as a topic
 * card with search terms fanning out of it.
 * ———————————————————————————————————————————————— */

export function SeedFan({ caption }: FigureProps) {
  const terms = [
    { text: 'react seo', note: 'broad', y: 22 },
    { text: 'seo in react', note: 'using React', y: 58 },
    { text: 'react vite seo', note: 'specific setup', y: 94 },
    { text: 'react seo friendly', note: 'is it viable?', y: 130 },
    { text: 'react seo meta tags', note: 'implementation', y: 166 },
  ]
  return (
    <Figure
      viewBox="0 0 460 210"
      label="One topic card on the left with five search terms fanning out to the right, each annotated with the reader it represents"
      caption={caption}
    >
      {/* The topic itself */}
      <rect x={14} y={78} width={104} height={54} rx={6} fill={SKY} {...stroke(1.5)} />
      <text x={66} y={100} textAnchor="middle" fontFamily={SANS} fontSize={BODY} fontWeight={700} fill={INK}>
        React
      </text>
      <text x={66} y={118} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={GREY}>
        SEO
      </text>

      {terms.map((term, i) => {
        const y = term.y + 6
        return (
          <g key={term.text}>
            {/* Fan line from the card to the term */}
            <path
              d={`M118 105 C 140 105, 142 ${y + 9}, 164 ${y + 9}`}
              fill="none"
              {...stroke(1.2)}
              strokeDasharray={i === 0 ? undefined : '4 3'}
            />
            <rect
              x={164}
              y={y - 4}
              width={170}
              height={26}
              rx={4}
              fill={i === 0 ? ORANGE : PAPER}
              {...stroke(1.3)}
            />
            <text
              x={174}
              y={y + 13}
              fontFamily={MONO}
              fontSize={BODY}
              fill={i === 0 ? WHITE : INK}
            >
              {term.text}
            </text>
            {/*
              The annotation sits on its own row under the term rather than to
              its right: at 13 units, "already using React" ran past the canvas
              edge in a 460-wide viewBox, and shrinking the type to fit would
              have put it below the legibility floor on a phone.
            */}
            <text x={174} y={y + 24} fontFamily={SANS} fontSize={TINY} fill={FAINT}>
              {term.note}
            </text>
          </g>
        )
      })}
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 2 · The four-step loop.
 *
 * Seeds → expand → judge → outline, drawn as a cycle because the fourth step
 * feeds the first when Search Console reveals new queries.
 * ———————————————————————————————————————————————— */

export function ResearchLoop({ caption }: FigureProps) {
  const steps = [
    { label: 'Seed', detail: 'short phrases', x: 62, y: 34, fill: SKY },
    { label: 'Expand', detail: 'related terms', x: 268, y: 34, fill: BUTTER },
    { label: 'Judge', detail: 'volume · intent', x: 268, y: 128, fill: PAPER },
    { label: 'Outline', detail: 'one article', x: 62, y: 128, fill: ORANGE },
  ]
  return (
    <Figure
      viewBox="0 0 420 210"
      label="A four-step cycle: seed keywords, expand into related terms, judge volume and difficulty and intent, then outline the article"
      caption={caption}
    >
      {steps.map((step, i) => (
        <g key={step.label}>
          <rect x={step.x} y={step.y} width={118} height={50} rx={5} fill={step.fill} {...stroke(1.4)} />
          <text
            x={step.x + 12}
            y={step.y + 22}
            fontFamily={SANS}
            fontSize={LABEL}
            fontWeight={700}
            fill={i === 3 ? WHITE : INK}
          >
            {step.label}
          </text>
          <text
            x={step.x + 12}
            y={step.y + 38}
            fontFamily={MONO}
            fontSize={TINY}
            fill={i === 3 ? WHITE : GREY}
          >
            {step.detail}
          </text>
        </g>
      ))}

      {/* Right arrow: seed → expand */}
      <path d="M182 59 h78" fill="none" {...stroke(1.5)} />
      <path d="M256 55 262 59 256 63" fill="none" {...stroke(1.5)} />
      {/* Down arrow: expand → judge */}
      <path d="M327 86 v34" fill="none" {...stroke(1.5)} />
      <path d="M323 116 327 122 331 116" fill="none" {...stroke(1.5)} />
      {/* Left arrow: judge → outline */}
      <path d="M266 153 h-78" fill="none" {...stroke(1.5)} />
      <path d="M192 149 186 153 192 157" fill="none" {...stroke(1.5)} />
      {/* Up arrow: outline → seed, dashed because it is the next round */}
      <path d="M121 126 v-34" fill="none" {...stroke(1.3)} strokeDasharray="4 3" />
      <path d="M117 96 121 90 125 96" fill="none" {...stroke(1.3)} />

      <text x={210} y={200} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={FAINT}>
        Search Console feeds the next round
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 3 · A tool window with the metrics.
 *
 * Volume, difficulty, and intent as three readouts, because that is what the
 * reader is being asked to look at in Step 3.
 * ———————————————————————————————————————————————— */

export function MetricsPanel({ caption }: FigureProps) {
  return (
    <Figure
      viewBox="0 0 460 200"
      label="A keyword tool window showing three readouts: search volume, keyword difficulty, and search intent"
      caption={caption}
    >
      {/* Window */}
      <rect x={16} y={16} width={428} height={168} rx={6} fill={WHITE} {...stroke(1.5)} />
      <path d="M16 42 h428" {...stroke(1.3)} />
      <circle cx={30} cy={29} r={3.2} fill={BLUSH} {...stroke(0.9)} />
      <circle cx={42} cy={29} r={3.2} fill={BUTTER} {...stroke(0.9)} />
      <circle cx={54} cy={29} r={3.2} fill={SKY_DEEP} {...stroke(0.9)} />
      <text x={72} y={34} fontFamily={MONO} fontSize={TINY} fill={GREY}>
        keyword: react vite seo
      </text>

      {/*
        Three readouts. Each is a labelled tile rather than a chart: the point
        is that these are estimates read off a tool, not measurements the
        article is presenting as fact.
      */}
      <g>
        <rect x={34} y={58} width={128} height={72} rx={5} fill={SKY} {...stroke(1.3)} />
        <text x={48} y={78} fontFamily={MONO} fontSize={TINY} fill={GREY}>
          VOLUME
        </text>
        <text x={48} y={108} fontFamily={SANS} fontSize={24} fontWeight={700} fill={INK}>
          &lt;100
        </text>
        <text x={48} y={122} fontFamily={SANS} fontSize={TINY} fill={GREY}>
          / month, est.
        </text>
      </g>

      <g>
        <rect x={172} y={58} width={128} height={72} rx={5} fill={BUTTER} {...stroke(1.3)} />
        <text x={186} y={78} fontFamily={MONO} fontSize={TINY} fill={GREY}>
          DIFFICULTY
        </text>
        <text x={186} y={108} fontFamily={SANS} fontSize={24} fontWeight={700} fill={INK}>
          N/A
        </text>
        <text x={186} y={122} fontFamily={SANS} fontSize={TINY} fill={GREY}>
          not zero
        </text>
      </g>

      <g>
        <rect x={310} y={58} width={116} height={72} rx={5} fill={PAPER} {...stroke(1.3)} />
        <text x={324} y={78} fontFamily={MONO} fontSize={TINY} fill={GREY}>
          INTENT
        </text>
        <text x={324} y={104} fontFamily={SANS} fontSize={BODY} fontWeight={700} fill={INK}>
          Learn
        </text>
        <text x={324} y={122} fontFamily={SANS} fontSize={TINY} fill={GREY}>
          how to
        </text>
      </g>

      {/* A note strip: the honesty the article insists on */}
      <rect x={34} y={142} width={392} height={26} rx={4} fill={PAPER} {...stroke(1)} strokeDasharray="4 3" />
      <text x={46} y={159} fontFamily={MONO} fontSize={TINY} fill={ORANGE_DEEP}>
        record country + date, or the number means nothing
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 4 · The SERP, read as a reader.
 *
 * Step 4 asks four questions of the first page of results. Drawn as a results
 * page with the questions as margin notes.
 * ———————————————————————————————————————————————— */

export function SerpRead({ caption }: FigureProps) {
  const results = [
    { title: 'A generic React SEO overview', kind: 'blog', fill: PAPER },
    { title: 'Official React docs — metadata', kind: 'docs', fill: SKY },
    { title: 'SEO agency: hire us', kind: 'service', fill: BLUSH },
  ]
  return (
    <Figure
      viewBox="0 0 460 206"
      label="A search results page with three results of different kinds — a blog post, official documentation, and a service page — annotated to show what to look for"
      caption={caption}
    >
      {/* Search box */}
      <rect x={16} y={16} width={300} height={30} rx={15} fill={WHITE} {...stroke(1.4)} />
      <circle cx={36} cy={31} r={6} fill="none" {...stroke(1.3)} />
      <path d="M41 36 l5 5" {...stroke(1.3)} />
      <text x={54} y={36} fontFamily={MONO} fontSize={TINY} fill={GREY}>
        react vite seo
      </text>

      {results.map((r, i) => {
        const y = 60 + i * 46
        return (
          <g key={r.title}>
            <rect x={16} y={y} width={300} height={38} rx={4} fill={r.fill} {...stroke(1.2)} />
            <text x={28} y={y + 16} fontFamily={SANS} fontSize={BODY} fontWeight={700} fill={INK}>
              {r.title}
            </text>
            <text x={28} y={y + 30} fontFamily={MONO} fontSize={TINY} fill={GREY}>
              {r.kind}
            </text>
          </g>
        )
      })}

      {/* The four questions, as margin notes tied to the page */}
      <path d="M320 60 v132" fill="none" {...stroke(1.2)} strokeDasharray="4 3" />
      {[
        'Tutorial or docs?',
        'General or Vite?',
        'Real examples?',
        'What is missing?',
      ].map((q, i) => (
        <g key={q}>
          <circle cx={328} cy={70 + i * 34} r={2.6} fill={ORANGE} />
          <text x={338} y={74 + i * 34} fontFamily={SANS} fontSize={TINY} fill={GREY}>
            {q}
          </text>
        </g>
      ))}
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 5 · From keyword to outline.
 *
 * Step 5 assigns a role to each phrase. Drawn as a mapping from terms to the
 * parts of the page they fill.
 * ———————————————————————————————————————————————— */

export function KeywordToOutline({ caption }: FigureProps) {
  const rows = [
    { term: 'react seo', role: 'title', fill: ORANGE, y: 30 },
    { term: 'react vite seo', role: 'scope', fill: SKY, y: 74 },
    { term: 'react seo meta tags', role: 'section', fill: BUTTER, y: 118 },
    { term: 'react prerendering', role: 'section', fill: BUTTER, y: 162 },
  ]
  return (
    <Figure
      viewBox="0 0 460 210"
      label="Four keywords on the left each mapped to the part of the article they fill: the title, the scope, and two sections"
      caption={caption}
    >
      {/* Left: the keyword list */}
      <text x={16} y={18} fontFamily={MONO} fontSize={TINY} fill={FAINT}>
        KEYWORD
      </text>
      {rows.map((r) => (
        <g key={r.term}>
          <rect x={16} y={r.y} width={150} height={28} rx={4} fill={PAPER} {...stroke(1.2)} />
          <text x={26} y={r.y + 18} fontFamily={MONO} fontSize={TINY} fill={INK}>
            {r.term}
          </text>
        </g>
      ))}

      {/* The mapping arrows */}
      {rows.map((r) => (
        <path
          key={`arrow-${r.term}`}
          d={`M168 ${r.y + 14} h28`}
          fill="none"
          {...stroke(1.2)}
        />
      ))}

      {/* Right: the page, with the slots the keywords fill */}
      <rect x={198} y={14} width={248} height={182} rx={5} fill={WHITE} {...stroke(1.4)} />
      <text x={210} y={30} fontFamily={MONO} fontSize={TINY} fill={FAINT}>
        ONE ARTICLE
      </text>

      {/* Title slot */}
      <rect x={210} y={40} width={224} height={30} rx={3} fill={ORANGE} {...stroke(1.2)} />
      <text x={220} y={59} fontFamily={SANS} fontSize={BODY} fontWeight={700} fill={WHITE}>
        React SEO with Vite
      </text>

      {/* Scope slot */}
      <rect x={210} y={78} width={224} height={22} rx={3} fill={SKY} {...stroke(1.2)} />
      <text x={220} y={93} fontFamily={MONO} fontSize={TINY} fill={INK}>
        scope: Vite specifically
      </text>

      {/* Section slots */}
      <rect x={210} y={108} width={224} height={22} rx={3} fill={BUTTER} {...stroke(1.2)} />
      <text x={220} y={123} fontFamily={MONO} fontSize={TINY} fill={INK}>
        H2: meta tags
      </text>
      <rect x={210} y={138} width={224} height={22} rx={3} fill={BUTTER} {...stroke(1.2)} />
      <text x={220} y={153} fontFamily={MONO} fontSize={TINY} fill={INK}>
        H2: prerendering
      </text>

      <text x={210} y={184} fontFamily={SANS} fontSize={TINY} fill={FAINT}>
        one page, several searches
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 6 · The measurement loop in Search Console.
 *
 * Impressions → clicks → the query you missed, drawn as a funnel that feeds
 * back into the content.
 * ———————————————————————————————————————————————— */

export function MeasureLoop({ caption }: FigureProps) {
  return (
    <Figure
      viewBox="0 0 460 200"
      label="A funnel from impressions to clicks to conversions, with the queries report feeding new sections back into the article"
      caption={caption}
    >
      {/* Funnel */}
      <path d="M30 30 h180 l-46 62 v52 l-88 24 V92 Z" fill={SKY} {...stroke(1.4)} />
      <path d="M52 52 h136" {...stroke(1)} strokeDasharray="4 3" />
      <path d="M70 76 h100" {...stroke(1)} strokeDasharray="4 3" />
      <text x={120} y={48} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={INK}>
        impressions
      </text>
      <text x={120} y={70} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={INK}>
        clicks
      </text>
      <text x={120} y={100} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={INK}>
        CTR
      </text>

      {/* The queries report */}
      <rect x={250} y={30} width={194} height={64} rx={5} fill={WHITE} {...stroke(1.3)} />
      <text x={262} y={48} fontFamily={MONO} fontSize={TINY} fill={FAINT}>
        QUERIES
      </text>
      <text x={262} y={68} fontFamily={MONO} fontSize={TINY} fill={INK}>
        react seo meta tags
      </text>
      <text x={262} y={84} fontFamily={SANS} fontSize={TINY} fill={ORANGE_DEEP}>
        40 impressions · covered once
      </text>

      {/* Arrow from funnel to report */}
      <path d="M212 62 h34" fill="none" {...stroke(1.4)} />
      <path d="M242 58 248 62 242 66" fill="none" {...stroke(1.4)} />

      {/* Feedback: the report adds a section */}
      <path d="M347 96 v34 h-227 v-12" fill="none" {...stroke(1.3)} strokeDasharray="5 3" />
      <path d="M116 124 120 118 124 124" fill="none" {...stroke(1.3)} />
      <text x={230} y={146} textAnchor="middle" fontFamily={SANS} fontSize={TINY} fill={GREY}>
        add the section the query asked for
      </text>

      <rect x={250} y={158} width={194} height={28} rx={4} fill={BUTTER} {...stroke(1.2)} />
      <text x={262} y={176} fontFamily={MONO} fontSize={TINY} fill={INK}>
        next round of research
      </text>
    </Figure>
  )
}
