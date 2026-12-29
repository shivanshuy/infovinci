/**
 * Illustrations for the DeepSeek V4.1 Flash 1017 review.
 *
 * Same hand as `seo/KeywordFigures.tsx` and `src/ui/playful.tsx`: thin ink
 * outlines, flat fills, a pale sky halo. Inline SVG rather than bitmaps, so
 * they stay sharp on a phone and ship no extra request.
 *
 * The palette is fixed rather than theme-derived, and each drawing sits on a
 * white plate, for the reason set out in `KeywordFigures.tsx`: these depict
 * objects — a model picker, a reasoning dial, a price bar — and ink on white
 * reads the same in both themes. Without the plate the #121212 labels would sit
 * at roughly 1.5:1 against the dark theme's panel background.
 */

const INK = '#121212'
const ORANGE = '#ee701e'
const SKY = '#afdff9'
const SKY_DEEP = '#7cc9ef'
const WHITE = '#ffffff'
const BLUSH = '#f7b3a4'
const BUTTER = '#ffe3a3'
const PAPER = '#f8f7fa'
const GREY = '#5c5c5c'
const FAINT = '#9a9a9a'

/*
 * Label sizes in viewBox units. At a 390px viewport these scale by roughly 0.6,
 * so 12 units paints near 7 CSS pixels — present but unreadable. The floor is
 * 13, matching the keyword figures.
 */
const BODY = 14
const TINY = 13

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

type FigureProps = { caption?: string }

function Figure({
  children,
  caption,
  label,
  viewBox,
}: {
  children: React.ReactNode
  caption?: string
  label: string
  viewBox: string
}) {
  const [width, height] = viewBox.split(' ').slice(2).map(Number)
  return (
    <figure className="seo-fig">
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
 * 1 · The model picker.
 *
 * The opening claim is "I switched", so the first drawing is the place the
 * switch happens: a list of models with one of them enabled. DeepSeek is the
 * highlighted row; the others are drawn as the alternatives that were already
 * on and stayed on.
 * ———————————————————————————————————————————————— */

export function ModelPicker({ caption }: FigureProps) {
  const models = [
    { name: 'Grok 4.7', y: 74, on: true },
    { name: 'Claude Opus 5.6', y: 108, on: true },
    { name: 'Claude Sonnet 5.6', y: 142, on: true },
    { name: 'DeepSeek V4.1 Flash 1017', y: 176, on: true, focus: true },
    { name: 'Gemini Neon', y: 210, on: true },
  ]
  return (
    <Figure
      viewBox="0 0 460 268"
      label="A model list in an editor's settings, with DeepSeek V4.1 Flash 1017 highlighted among the other models that are also switched on"
      caption={caption}
    >
      {/* Window */}
      <rect x={16} y={16} width={428} height={236} rx={6} fill={WHITE} {...stroke(1.5)} />
      <path d="M16 48 h428" {...stroke(1.3)} />
      <circle cx={30} cy={32} r={3.2} fill={BLUSH} {...stroke(0.9)} />
      <circle cx={42} cy={32} r={3.2} fill={BUTTER} {...stroke(0.9)} />
      <circle cx={54} cy={32} r={3.2} fill={SKY_DEEP} {...stroke(0.9)} />
      <text x={72} y={37} fontFamily={MONO} fontSize={TINY} fill={GREY}>
        models
      </text>

      {/* Search field */}
      <rect x={28} y={58} width={404} height={0} fill="none" />

      {models.map((m) => (
        <g key={m.name}>
          <rect
            x={28}
            y={m.y - 18}
            width={404}
            height={28}
            rx={4}
            fill={m.focus ? SKY : PAPER}
            {...stroke(m.focus ? 1.6 : 1)}
          />
          <text
            x={40}
            y={m.y}
            fontFamily={SANS}
            fontSize={BODY}
            fontWeight={m.focus ? 700 : 500}
            fill={INK}
          >
            {m.name}
          </text>
          {/* Toggle, drawn on */}
          <rect
            x={396}
            y={m.y - 13}
            width={26}
            height={14}
            rx={7}
            fill={m.focus ? ORANGE : '#8fbf8f'}
            {...stroke(1.1)}
          />
          <circle cx={m.focus ? 415 : 415} cy={m.y - 6} r={4.6} fill={WHITE} {...stroke(1)} />
        </g>
      ))}

      {/* Callout to the highlighted row */}
      <path d="M432 176 h14" fill="none" {...stroke(1.4)} />
      <text x={352} y={252} textAnchor="end" fontFamily={MONO} fontSize={TINY} fill={ORANGE}>
        the one I use
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 2 · Five reasoning levels.
 *
 * Cursor exposes None through Max, and the review uses High. Drawn as a stepped
 * scale with High marked, because the useful part is "there are five and I am
 * not on the top one" — not that High is objectively right.
 * ———————————————————————————————————————————————— */

export function ReasoningDial({ caption }: FigureProps) {
  const levels = ['None', 'Low', 'Medium', 'High', 'Max']
  const baseY = 150
  return (
    <Figure
      viewBox="0 0 460 200"
      label="Five ascending steps labelled None, Low, Medium, High and Max, with High marked as the level in use"
      caption={caption}
    >
      {levels.map((level, i) => {
        const w = 58
        const gap = 12
        const x = 34 + i * (w + gap)
        const h = 34 + i * 20
        const isHigh = level === 'High'
        return (
          <g key={level}>
            <rect
              x={x}
              y={baseY - h}
              width={w}
              height={h}
              rx={5}
              fill={isHigh ? ORANGE : SKY}
              {...stroke(isHigh ? 1.8 : 1.3)}
            />
            <text
              x={x + w / 2}
              y={baseY + 20}
              textAnchor="middle"
              fontFamily={MONO}
              fontSize={TINY}
              fontWeight={isHigh ? 700 : 400}
              fill={isHigh ? INK : GREY}
            >
              {level}
            </text>
            {isHigh && (
              <>
                <path
                  d={`M${x + w / 2} ${baseY - h - 8} v-14`}
                  fill="none"
                  {...stroke(1.6)}
                />
                <path
                  d={`M${x + w / 2 - 5} ${baseY - h - 20} l5 -6 5 6`}
                  fill="none"
                  {...stroke(1.6)}
                />
              </>
            )}
          </g>
        )
      })}
      <text x={230} y={190} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={FAINT}>
        higher effort → more tokens, more time
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 3 · Output price per million tokens.
 *
 * Bars rather than a table because the claim is a ratio, and a ratio is easier
 * to see than to read. Same axis for all four, drawn to scale.
 * ———————————————————————————————————————————————— */

export function PriceBars({ caption }: FigureProps) {
  const rows = [
    { name: 'Claude Opus 5.6', price: 20, note: '$20.00' },
    { name: 'Claude Sonnet 5.6', price: 10, note: '$10.00' },
    { name: 'Grok 4.7', price: 6, note: '$6.00' },
    { name: 'DeepSeek V4.1 Flash', price: 1.2, note: '$1.20', focus: true },
  ]
  const maxW = 190
  const max = 20
  return (
    <Figure
      viewBox="0 0 460 224"
      label="Bar chart of output price per million tokens: Claude Opus 5.6 at 20 dollars, Claude Sonnet 5.6 at 10 dollars, Grok 4.7 at 6 dollars, and DeepSeek V4.1 Flash 1017 at 1 dollar 20"
      caption={caption}
    >
      <text x={16} y={20} fontFamily={MONO} fontSize={TINY} fill={GREY}>
        output, USD per 1M tokens
      </text>
      {rows.map((row, i) => {
        const y = 38 + i * 40
        const w = Math.max(6, (row.price / max) * maxW)
        return (
          <g key={row.name}>
            <text x={16} y={y + 13} fontFamily={SANS} fontSize={BODY} fill={INK}>
              {row.name}
            </text>
            <rect
              x={188}
              y={y}
              width={maxW}
              height={20}
              rx={3}
              fill={PAPER}
              {...stroke(1)}
            />
            <rect
              x={188}
              y={y}
              width={w}
              height={20}
              rx={3}
              fill={row.focus ? ORANGE : SKY_DEEP}
              {...stroke(row.focus ? 1.6 : 1.1)}
            />
            <text
              x={188 + w + 8}
              y={y + 14}
              fontFamily={MONO}
              fontSize={TINY}
              fontWeight={row.focus ? 700 : 400}
              fill={row.focus ? ORANGE : GREY}
            >
              {row.note}
            </text>
          </g>
        )
      })}
      <path d="M16 202 h428" {...stroke(1.1)} />
      <text x={16} y={214} fontFamily={MONO} fontSize={TINY} fill={FAINT}>
        standard rates, before caching
      </text>
    </Figure>
  )
}

/* ————————————————————————————————————————————————
 * 4 · Cost per task, not per token.
 *
 * The caution in the review: a cheap model that retries costs more than a dear
 * one that lands first time. Two paths, same task, different totals.
 * ———————————————————————————————————————————————— */

export function CostPerTask({ caption }: FigureProps) {
  return (
    <Figure
      viewBox="0 0 460 190"
      label="Two paths to the same finished task: one attempt on a cheaper model, and three attempts on a more expensive one, with the cheaper model still costing less in total"
      caption={caption}
    >
      {/* Task */}
      <rect x={14} y={70} width={78} height={46} rx={5} fill={SKY} {...stroke(1.5)} />
      <text x={53} y={92} textAnchor="middle" fontFamily={SANS} fontSize={BODY} fontWeight={700} fill={INK}>
        task
      </text>
      <text x={53} y={108} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={GREY}>
        one job
      </text>

      {/* Cheap path — one attempt */}
      <path d="M92 86 h60" fill="none" {...stroke(1.4)} />
      <path d="M148 82 154 86 148 90" fill="none" {...stroke(1.4)} />
      <rect x={154} y={68} width={96} height={36} rx={4} fill={WHITE} {...stroke(1.3)} />
      <text x={202} y={91} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={INK}>
        1 attempt
      </text>

      {/* Expensive path — three attempts */}
      <path d="M92 100 h60" fill="none" {...stroke(1.2)} strokeDasharray="4 3" />
      <path d="M148 96 154 100 148 104" fill="none" {...stroke(1.2)} />
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x={154 + i * 34}
          y={112}
          width={30}
          height={26}
          rx={3}
          fill={PAPER}
          {...stroke(1.1)}
        />
      ))}
      <text x={266} y={130} fontFamily={MONO} fontSize={TINY} fill={GREY}>
        3 attempts
      </text>

      {/* Outcomes */}
      <rect x={300} y={64} width={144} height={44} rx={4} fill={ORANGE} {...stroke(1.6)} />
      <text x={372} y={83} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fontWeight={700} fill={WHITE}>
        cheaper in total
      </text>
      <text x={372} y={99} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={WHITE}>
        on this task
      </text>

      <rect x={300} y={114} width={144} height={44} rx={4} fill={WHITE} {...stroke(1.3)} />
      <text x={372} y={133} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={INK}>
        still costs more
      </text>
      <text x={372} y={149} textAnchor="middle" fontFamily={MONO} fontSize={TINY} fill={GREY}>
        at 3 attempts
      </text>

      <text x={16} y={180} fontFamily={MONO} fontSize={TINY} fill={FAINT}>
        per-token price is not per-task cost
      </text>
    </Figure>
  )
}
