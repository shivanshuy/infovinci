/**
 * Illustrations for the affiliate marketing guide.
 *
 * Same hand as the other guide figures: ink outlines and flat fills on a
 * white plate, so they read in both themes.
 */

const INK = '#121212'
const ORANGE = '#ee701e'
const SKY = '#afdff9'
const SKY_DEEP = '#7cc9ef'
const WHITE = '#ffffff'
const PAPER = '#f8f7fa'
const GREY = '#5c5c5c'

const SANS = 'Outfit, system-ui, sans-serif'
const MONO = "'IBM Plex Mono', ui-monospace, monospace"

function stroke(width = 1.3) {
  return {
    stroke: INK,
    strokeWidth: width,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
}

type FigureProps = { caption?: string }

function Figure({
  children,
  caption,
  label,
  height,
}: {
  children: React.ReactNode
  caption?: string
  label: string
  height: number
}) {
  return (
    <figure className="seo-fig">
      <div className="seo-fig__scroll">
        <svg viewBox={`0 0 460 ${height}`} role="img" aria-label={label} preserveAspectRatio="xMidYMid meet">
          <rect x={0} y={0} width={460} height={height} fill={WHITE} stroke="none" />
          {children}
        </svg>
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}

export function TenMinutePlan({ caption }: FigureProps) {
  const steps = [
    { time: '0–2 min', label: 'Check your site' },
    { time: '2–4 min', label: 'Sign up with Cuelinks' },
    { time: '4–6 min', label: 'Pick one campaign' },
    { time: '6–8 min', label: 'Create a tracked link' },
    { time: '8–10 min', label: 'Disclose, publish, share' },
  ]
  return (
    <Figure
      height={252}
      label="A ten-minute timeline in five two-minute steps: check your site, sign up with Cuelinks, pick one campaign, create a tracked link, and disclose, publish and share"
      caption={caption}
    >
      <path d="M118 30 V222" fill="none" {...stroke(1.2)} strokeDasharray="3 4" />
      {steps.map((step, i) => {
        const y = 30 + i * 48
        const last = i === steps.length - 1
        return (
          <g key={step.time}>
            <text x={98} y={y + 5} textAnchor="end" fontFamily={MONO} fontSize={13} fill={GREY}>
              {step.time}
            </text>
            <circle cx={118} cy={y} r={12} fill={last ? ORANGE : SKY} {...stroke()} />
            <text x={118} y={y + 5} textAnchor="middle" fontFamily={SANS} fontSize={14} fontWeight={700} fill={INK}>
              {i + 1}
            </text>
            <rect x={146} y={y - 16} width={290} height={32} rx={5} fill={last ? SKY : PAPER} {...stroke(1)} />
            <text x={162} y={y + 5} fontFamily={SANS} fontSize={15} fontWeight={600} fill={INK}>
              {step.label}
            </text>
          </g>
        )
      })}
    </Figure>
  )
}

export function AffiliateFlow({ caption }: FigureProps) {
  const nodes = [
    { x: 14, title: 'Your review', sub: 'honest advice', fill: SKY },
    { x: 168, title: 'Tracked link', sub: 'via the network', fill: ORANGE },
    { x: 322, title: 'Retailer', sub: 'product page', fill: SKY },
  ]
  return (
    <Figure
      height={176}
      label="A reader moves from your review through a tracked link to the retailer's product page, and a qualifying purchase returns a commission"
      caption={caption}
    >
      {nodes.map((node, i) => (
        <g key={node.title}>
          <rect x={node.x} y={22} width={124} height={62} rx={6} fill={node.fill} {...stroke()} />
          <text x={node.x + 62} y={49} textAnchor="middle" fontFamily={SANS} fontSize={15} fontWeight={700} fill={INK}>
            {node.title}
          </text>
          <text x={node.x + 62} y={69} textAnchor="middle" fontFamily={SANS} fontSize={13} fill={INK}>
            {node.sub}
          </text>
          {i < nodes.length - 1 && (
            <>
              <path d={`M${node.x + 128} 53 h22`} fill="none" {...stroke()} />
              <path d={`M${node.x + 145} 48 l5 5 -5 5`} fill="none" {...stroke()} />
            </>
          )}
        </g>
      ))}
      <path d="M384 90 V128 H76 V92" fill="none" {...stroke(1.2)} strokeDasharray="4 4" />
      <path d="M71 97 l5 -6 5 6" fill="none" {...stroke(1.2)} />
      <rect x={128} y={114} width={204} height={28} rx={14} fill={WHITE} {...stroke(1)} />
      <text x={230} y={133} textAnchor="middle" fontFamily={MONO} fontSize={13} fill={INK}>
        commission, if validated
      </text>
      <text x={230} y={164} textAnchor="middle" fontFamily={MONO} fontSize={13} fill={GREY}>
        paid only after approval
      </text>
    </Figure>
  )
}

export function CommissionFunnel({ caption }: FigureProps) {
  const rows = [
    { label: 'Article visitors', value: '100', w: 250, fill: SKY },
    { label: 'Link clicks (10%)', value: '10', w: 150, fill: SKY_DEEP },
    { label: 'Buyers (2%)', value: '0.2', w: 80, fill: ORANGE },
  ]
  return (
    <Figure
      height={206}
      label="An illustrative funnel: 100 article visitors, 10 link clicks, 0.2 expected buyers, and 60 rupees of expected commission"
      caption={caption}
    >
      {rows.map((row, i) => {
        const y = 18 + i * 46
        return (
          <g key={row.label}>
            <text x={16} y={y + 21} fontFamily={SANS} fontSize={14} fill={INK}>
              {row.label}
            </text>
            <rect x={150} y={y} width={row.w} height={32} rx={4} fill={row.fill} {...stroke(1.1)} />
            <text x={162} y={y + 21} fontFamily={MONO} fontSize={14} fontWeight={700} fill={INK}>
              {row.value}
            </text>
          </g>
        )
      })}
      <path d="M16 158 H444" {...stroke(1)} />
      <text x={16} y={186} fontFamily={SANS} fontSize={15} fontWeight={700} fill={INK}>
        0.2 × ₹300 = ₹60 expected
      </text>
      <text x={444} y={186} textAnchor="end" fontFamily={MONO} fontSize={13} fill={GREY}>
        hypothetical
      </text>
    </Figure>
  )
}
