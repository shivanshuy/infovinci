/**
 * Sketchy product illustrations.
 *
 * Thin black outlines, flat fills, and a pale blue halo behind each subject.
 * Scenes stay about the thing being reviewed, drawn with the same light line
 * as Aardvark: ink, white, orange, and sky blue.
 */

export const PLAY = {
  ink: '#121212',
  orange: '#ee701e',
  orangeDeep: '#d9671d',
  sky: '#afdff9',
  skyDeep: '#7cc9ef',
  mint: '#7cc9ef',
  butter: '#ee701e',
  blush: '#f7b3a4',
  paper: '#f8f7fa',
  white: '#ffffff',
} as const

/** Thin outline every shape uses, so the set reads as one hand. */
function stroke(width = 1.5) {
  const thin = width > 1.6 ? Math.max(0.9, width * 0.45) : width
  return {
    stroke: PLAY.ink,
    strokeWidth: thin,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }
}

/** Hero art is scaled up, so its line stays lighter than the tile set. */
function heroStroke(width = 1.05) {
  return stroke(width)
}

function Halo({ r = 46 }: { r?: number }) {
  return <circle cx="50" cy="50" r={r} fill={PLAY.sky} />
}

/* ------------------------------------------------------------------ */
/* Hero: three playful scenes — a scored review, a tested gadget, a    */
/* guide being read. Same hand as the rest of the site.                */
/* ------------------------------------------------------------------ */

export function HeroScene({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 480 200"
      preserveAspectRatio="xMidYMid meet"
      role="img"
      aria-label="A scored phone with a review card, a laptop and camera on the test bench, and an open guide"
    >
      <rect width="480" height="200" fill={PLAY.white} />

      <circle cx="92" cy="104" r="62" fill={PLAY.sky} />
      <circle cx="248" cy="102" r="70" fill={PLAY.sky} />
      <circle cx="400" cy="104" r="62" fill={PLAY.sky} />

      {/* Phone review: scored phone with a verdict card sliding out. */}
      <g transform="rotate(-12 86 108)">
        <rect x="58" y="54" width="46" height="92" rx="9" fill={PLAY.orange} {...heroStroke(1.15)} />
        <rect x="64" y="62" width="34" height="70" rx="4" fill={PLAY.white} {...heroStroke(0.95)} />
        <path d="M70 74h22M70 82h14" {...heroStroke(0.9)} />
        <path
          d="m72 96 1.3 2.7 3 .3-2.2 2 .6 2.9-2.7-1.5-2.7 1.5.6-2.9-2.2-2 3-.3Z"
          fill={PLAY.orange}
          {...heroStroke(0.7)}
        />
        <path
          d="m84 96 1.3 2.7 3 .3-2.2 2 .6 2.9-2.7-1.5-2.7 1.5.6-2.9-2.2-2 3-.3Z"
          fill={PLAY.orange}
          {...heroStroke(0.7)}
        />
        <path d="M72 118h16" {...heroStroke(0.9)} />
      </g>
      <g transform="rotate(10 118 92)">
        <rect x="96" y="74" width="40" height="28" rx="3" fill={PLAY.white} {...heroStroke(1.05)} />
        <path d="M102 84h22M102 91h14" {...heroStroke(0.85)} />
        <path d="M124 90l2.2 2.2 4.2-4.4" fill="none" {...heroStroke(0.95)} />
      </g>

      {/* Test bench: laptop, headphones, and a small camera. */}
      <rect x="200" y="62" width="92" height="60" rx="6" fill={PLAY.orange} {...heroStroke(1.15)} />
      <rect x="208" y="70" width="76" height="42" rx="3" fill={PLAY.white} {...heroStroke(0.95)} />
      <path d="M218 82h34M218 91h22" {...heroStroke(0.9)} />
      <circle cx="266" cy="94" r="7" fill={PLAY.sky} {...heroStroke(0.9)} />
      <path d="M190 124h112l-7 13H197Z" fill={PLAY.orange} {...heroStroke(1.1)} />
      <path d="M214 137h44" {...heroStroke(0.85)} />
      <path d="M216 54c0-11 9-18 20-18s20 7 20 18" fill="none" {...heroStroke(1.1)} />
      <rect x="208" y="52" width="11" height="16" rx="3.5" fill={PLAY.white} {...heroStroke(1)} />
      <rect x="253" y="52" width="11" height="16" rx="3.5" fill={PLAY.white} {...heroStroke(1)} />
      <g transform="rotate(8 292 118)">
        <rect x="276" y="108" width="28" height="20" rx="3" fill={PLAY.white} {...heroStroke(1.05)} />
        <circle cx="290" cy="118" r="5.5" fill={PLAY.sky} {...heroStroke(0.9)} />
        <rect x="298" y="111" width="4" height="3" rx="1" fill={PLAY.orange} {...heroStroke(0.7)} />
      </g>

      {/* Open guide: thin-line book, bookmark, and a pencil. */}
      <g transform="rotate(-7 400 108)">
        <path
          d="M348 94c17-14 38-14 52-2 14-12 35-12 52 2v52c-17-11-38-11-52 2-14-13-35-13-52-2Z"
          fill={PLAY.orange}
          {...heroStroke(1.15)}
        />
        <path
          d="M356 98c13-11 31-11 44-2v48c-13-8-31-8-44 2Z"
          fill={PLAY.white}
          {...heroStroke(1)}
        />
        <path
          d="M400 96c13-9 31-9 44 2v48c-13-10-31-10-44-2Z"
          fill={PLAY.white}
          {...heroStroke(1)}
        />
        <path d="M400 96v48" {...heroStroke(0.95)} />
        <path d="M366 110h24M366 119h18M366 128h22" {...heroStroke(0.85)} />
        <path d="M410 110h24M410 119h18M410 128h22" {...heroStroke(0.85)} />
        <path d="M394 78v20l6-4 6 4V78" fill={PLAY.orange} {...heroStroke(0.95)} />
      </g>
      <g transform="rotate(-18 434 156)">
        <rect x="414" y="152" width="32" height="7" rx="2" fill={PLAY.white} {...heroStroke(0.95)} />
        <path d="M446 152l8 3.5-8 3.5Z" fill={PLAY.orange} {...heroStroke(0.8)} />
        <path d="M420 152v7" {...heroStroke(0.75)} />
      </g>
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Benefit icons                                                       */
/* ------------------------------------------------------------------ */

export function PlayBenefitIcon({ id }: { id: 'dated' | 'tested' | 'catch' | 'score' }) {
  const common = { viewBox: '0 0 32 32', width: 30, height: 30, 'aria-hidden': true } as const
  if (id === 'dated') {
    return (
      <svg {...common}>
        <rect x="4.5" y="7" width="23" height="20" rx="4" fill={PLAY.white} {...stroke(2.2)} />
        <path d="M4.5 13.5h23M11 4.5v5M21 4.5v5" {...stroke(2.2)} />
        <circle cx="12" cy="19" r="1.6" fill={PLAY.orange} />
        <circle cx="20" cy="19" r="1.6" fill={PLAY.mint} />
      </svg>
    )
  }
  if (id === 'tested') {
    return (
      <svg {...common}>
        <circle cx="16" cy="18" r="9.5" fill={PLAY.white} {...stroke(2.2)} />
        <path d="M16 13v5l3.2 2" {...stroke(2)} />
        <path d="M13 5.5h6" {...stroke(2.2)} />
        <path d="M16 5.5v3" {...stroke(2.2)} />
      </svg>
    )
  }
  if (id === 'catch') {
    return (
      <svg {...common}>
        <path d="M16 4.5 29 27H3L16 4.5Z" fill={PLAY.butter} {...stroke(2.2)} />
        <path d="M16 13v6.5" {...stroke(2.4)} />
        <circle cx="16" cy="23.2" r="1.3" fill={PLAY.ink} />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path
        d="m16 4.5 3 7.2 7.8.7-5.9 5.1 1.8 7.6L16 21.4 9.3 25.1l1.8-7.6L5.2 12.4l7.8-.7Z"
        fill={PLAY.butter}
        {...stroke(2.2)}
      />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* How it works                                                        */
/* ------------------------------------------------------------------ */

/** Step 1: compare — a price table with one row chosen. */
export function StepCompare({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Comparing hourly prices">
      <Halo r={40} />
      <rect x="16" y="24" width="68" height="18" rx="4" fill={PLAY.white} {...stroke(2.8)} />
      <rect x="16" y="46" width="68" height="18" rx="4" fill={PLAY.butter} {...stroke(2.8)} />
      <rect x="16" y="68" width="68" height="18" rx="4" fill={PLAY.white} {...stroke(2.8)} />
      <path d="M24 33h26M24 55h26M24 77h26" {...stroke(1.9)} />
      <path d="M62 33h14M62 77h14" {...stroke(1.9)} />
      <path d="M62 51l3 3 6-7" fill="none" {...stroke(2.8)} />
      <path d="M10 55l-4 2 4 2" {...stroke(2.4)} />
    </svg>
  )
}

/** Step 2: test — a card in a rig with a running job. */
export function StepTest({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Running the machine yourself">
      <Halo r={40} />
      <rect x="18" y="26" width="64" height="52" rx="5" fill={PLAY.white} {...stroke()} />
      <rect x="28" y="38" width="34" height="28" rx="3" fill={PLAY.sky} {...stroke(2.4)} />
      <path d="M34 46h14M34 52h10" {...stroke(1.9)} />
      <rect x="68" y="46" width="6" height="20" rx="2" fill={PLAY.mint} {...stroke(2)} />
      <rect x="68" y="38" width="6" height="6" rx="2" fill={PLAY.orange} {...stroke(2)} />
      <path d="M24 78v6M76 78v6" {...stroke(2.4)} />
      <circle cx="80" cy="30" r="5" fill={PLAY.butter} {...stroke(2.2)} />
      <path d="M78.4 30l1.4 1.4 2.4-2.6" fill="none" {...stroke(1.8)} />
    </svg>
  )
}

/** Step 3: read — an open report with the catch flagged. */
export function StepReport({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="A written review with the catch noted">
      <Halo r={40} />
      <rect x="22" y="20" width="56" height="62" rx="5" fill={PLAY.white} {...stroke()} />
      <path d="M32 34h30M32 44h30M32 54h22" {...stroke(2)} />
      <path d="M62 62v14" {...stroke(2.4)} />
      <path d="M62 62h16l-4 5 4 5H62Z" fill={PLAY.blush} {...stroke(2.2)} />
      <path d="M32 68l2.6 2.6 5-5.4" fill="none" {...stroke(2.6)} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */

/** Product moment on the home page: the cheapest card, tagged. */
export function PickScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="The cheapest card this hour">
      <Halo r={43} />
      <rect x="16" y="38" width="68" height="40" rx="5" fill={PLAY.white} {...stroke()} />
      <rect x="28" y="48" width="24" height="20" rx="3" fill={PLAY.sky} {...stroke(2.4)} />
      <path d="M34 54h12M34 60h8" {...stroke(1.8)} />
      <circle cx="70" cy="58" r="10" fill={PLAY.orange} {...stroke(2.4)} />
      <path d="M70 49v18M61 58h18" {...stroke(1.8)} />
      <path d="M24 78v4M32 78v4M40 78v4M48 78v4M56 78v4M64 78v4M72 78v4" {...stroke(2.1)} />
      <g transform="rotate(-10 50 24)">
        <rect x="30" y="16" width="40" height="15" rx="3" fill={PLAY.butter} {...stroke(2.4)} />
        <path d="M36 22h28M36 26h16" {...stroke(1.8)} />
      </g>
      <circle cx="30.5" cy="16.5" r="1.6" fill={PLAY.ink} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Guides and comparisons                                              */
/* ------------------------------------------------------------------ */

/** Guide tile: a document with a bookmark. */
export function GuideScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="A written guide">
      <Halo r={42} />
      <rect x="26" y="20" width="48" height="62" rx="4" fill={PLAY.white} {...stroke()} />
      <path d="M36 34h28M36 44h28M36 54h18" {...stroke(2)} />
      <path d="M60 62v16l-6-4-6 4V62Z" fill={PLAY.orange} {...stroke(2.2)} />
      <path
        d="M20 30l1.4 3 3 1.4-3 1.4L20 39l-1.4-3-3-1.4 3-1.4Z"
        fill={PLAY.mint}
        {...stroke(1.6)}
      />
    </svg>
  )
}

/** Training: a small GPU feeding a stack of dataset cards. */
export function TrainingScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Training a model on a GPU">
      <Halo r={42} />
      <rect x="16" y="34" width="40" height="30" rx="4" fill={PLAY.white} {...stroke()} />
      <rect x="22" y="40" width="12" height="12" rx="2" fill={PLAY.sky} {...stroke(2)} />
      <circle cx="44" cy="46" r="6" fill={PLAY.orange} {...stroke(2)} />
      <path d="M22 64v5M30 64v5M38 64v5M46 64v5" {...stroke(2)} />
      <g transform="rotate(8 72 42)">
        <rect x="58" y="24" width="26" height="18" rx="3" fill={PLAY.butter} {...stroke(2.4)} />
        <path d="M63 31h16M63 36h10" {...stroke(1.7)} />
      </g>
      <g transform="rotate(-6 74 62)">
        <rect x="60" y="52" width="26" height="18" rx="3" fill={PLAY.mint} {...stroke(2.4)} />
        <path d="M65 59h16M65 64h10" {...stroke(1.7)} />
      </g>
    </svg>
  )
}

/** Inference: a model box serving a reply. */
export function InferenceScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Serving a model">
      <Halo r={42} />
      <rect x="22" y="28" width="56" height="40" rx="5" fill={PLAY.white} {...stroke()} />
      <rect x="30" y="36" width="18" height="14" rx="2" fill={PLAY.sky} {...stroke(2)} />
      <path d="M54 40h16M54 46h10" {...stroke(1.8)} />
      <path d="M34 68v8M66 68v8" {...stroke(2.3)} />
      <g transform="rotate(-10 28 78)">
        <rect x="14" y="70" width="28" height="14" rx="3" fill={PLAY.butter} {...stroke(2.2)} />
        <path d="M19 76h16" {...stroke(1.6)} />
      </g>
      <path d="M70 74h16" {...stroke(2.2)} />
      <path d="M82 70.6 86 74l-4 3.4" fill="none" {...stroke(2.2)} />
    </svg>
  )
}

/** Agents: two notebooks passing a note. */
export function AgentsScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Two agents passing a task">
      <Halo r={42} />
      <rect x="12" y="30" width="30" height="40" rx="4" fill={PLAY.white} {...stroke(2.8)} />
      <rect x="58" y="30" width="30" height="40" rx="4" fill={PLAY.butter} {...stroke(2.8)} />
      <path d="M18 40h18M18 48h12" {...stroke(1.8)} />
      <path d="M64 40h18M64 48h12" {...stroke(1.8)} />
      <path d="M44 50h12" {...stroke(2.3)} />
      <path d="M52 46.6 56 50l-4 3.4" fill="none" {...stroke(2.3)} />
      <circle cx="27" cy="60" r="4" fill={PLAY.mint} {...stroke(1.8)} />
      <circle cx="73" cy="60" r="4" fill={PLAY.orange} {...stroke(1.8)} />
    </svg>
  )
}

/** Infrastructure: a small rack with a traffic light. */
export function InfraScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Servers and the network in front of them">
      <Halo r={42} />
      <rect x="28" y="18" width="36" height="64" rx="4" fill={PLAY.white} {...stroke()} />
      <path d="M36 30h20M36 42h20M36 54h20M36 66h20" {...stroke(2)} />
      <circle cx="40" cy="30" r="2.2" fill={PLAY.mint} />
      <circle cx="40" cy="42" r="2.2" fill={PLAY.butter} />
      <circle cx="40" cy="54" r="2.2" fill={PLAY.orange} />
      <circle cx="40" cy="66" r="2.2" fill={PLAY.skyDeep} />
      <rect x="68" y="38" width="16" height="28" rx="3" fill={PLAY.blush} {...stroke(2.3)} />
      <circle cx="76" cy="46" r="2.4" fill={PLAY.white} {...stroke(1.4)} />
      <circle cx="76" cy="54" r="2.4" fill={PLAY.white} {...stroke(1.4)} />
      <circle cx="76" cy="62" r="2.4" fill={PLAY.white} {...stroke(1.4)} />
    </svg>
  )
}

/** Foundations: stacked blocks, the theory under the rest. */
export function FoundationsScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Stacked building blocks">
      <Halo r={42} />
      <rect x="22" y="58" width="56" height="16" rx="3" fill={PLAY.sky} {...stroke(2.6)} />
      <rect x="28" y="40" width="44" height="16" rx="3" fill={PLAY.mint} {...stroke(2.6)} />
      <rect x="34" y="22" width="32" height="16" rx="3" fill={PLAY.butter} {...stroke(2.6)} />
      <path d="M40 30h20M34 48h32M28 66h44" {...stroke(1.7)} />
    </svg>
  )
}

/** About: a person at a desk with a GPU, a mug, and a notebook. */
export function AboutScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="A desk with a gadget, a review card, and an open guide">
      <Halo r={44} />
      <rect x="14" y="62" width="72" height="8" rx="2" fill={PLAY.butter} {...stroke(2.4)} />
      <rect x="20" y="36" width="22" height="26" rx="4" fill={PLAY.white} {...stroke(2.6)} />
      <rect x="24" y="41" width="14" height="14" rx="2" fill={PLAY.sky} {...stroke(1.8)} />
      <circle cx="31" cy="58" r="1.8" fill={PLAY.orange} {...stroke(1.4)} />
      <rect x="48" y="40" width="30" height="22" rx="3" fill={PLAY.white} {...stroke(2.4)} />
      <path d="M53 47h20M53 53h14" {...stroke(1.6)} />
      <path
        d="m70 54 1.2 2.5 2.7.3-2 1.8.6 2.6-2.5-1.4-2.5 1.4.6-2.6-2-1.8 2.7-.3Z"
        fill={PLAY.butter}
        {...stroke(1.4)}
      />
      <path d="M18 28c4-8 14-8 16 0" fill="none" {...stroke(2.2)} />
      <circle cx="26" cy="22" r="7" fill={PLAY.mint} {...stroke(2.2)} />
    </svg>
  )
}

/** Publishing: an article page with a link chain and a coin. */
export function PublishingScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="An article page with a link and a coin">
      <Halo r={42} />
      <rect x="18" y="16" width="50" height="66" rx="4" fill={PLAY.white} {...stroke(2.6)} />
      <rect x="25" y="24" width="36" height="14" rx="2" fill={PLAY.sky} {...stroke(2)} />
      <path d="M25 46h34M25 53h26M25 60h18" fill="none" {...stroke(2)} />
      <rect x="25" y="67" width="22" height="8" rx="3" fill={PLAY.orange} {...stroke(1.8)} />
      <circle cx="70" cy="66" r="15" fill={PLAY.orange} {...stroke(2.6)} />
      <circle cx="70" cy="66" r="9.5" fill="none" stroke={PLAY.white} strokeWidth="1.4" />
      <path d="M70 61v10M67 63.5h5M67 68.5h5" fill="none" stroke={PLAY.white} strokeWidth="1.4" strokeLinecap="round" />
      <path
        d="M80 20l1.4 3.1 3.1 1.4-3.1 1.4L80 29l-1.4-3.1-3.1-1.4 3.1-1.4Z"
        fill={PLAY.butter}
        {...stroke(1.6)}
      />
    </svg>
  )
}

export function guideScene(category: string | null | undefined) {
  if (category === 'publishing') return PublishingScene
  if (category === 'training') return TrainingScene
  if (category === 'inference') return InferenceScene
  if (category === 'agents') return AgentsScene
  if (category === 'infrastructure') return InfraScene
  if (category === 'foundations') return FoundationsScene
  return GuideScene
}

/** Blog default: an illustrated article card with a tiny pencil and sparkle. */
export function BlogScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="A technical blog post">
      <Halo r={42} />
      <rect x="20" y="20" width="54" height="60" rx="5" fill={PLAY.white} {...stroke(2.6)} />
      <rect x="27" y="28" width="40" height="16" rx="3" fill={PLAY.orange} {...stroke(1.9)} />
      <path d="M27 52h40M27 60h34M27 68h22" {...stroke(1.9)} />
      <g transform="rotate(-32 76 58)">
        <rect x="70" y="34" width="9" height="36" rx="2" fill={PLAY.white} {...stroke(2)} />
        <rect x="70" y="34" width="9" height="7" rx="1.5" fill={PLAY.blush} {...stroke(1.8)} />
        <path d="M70 70 74.5 79 79 70Z" fill={PLAY.orange} {...stroke(1.8)} />
      </g>
      <path
        d="M17 24l1.4 3.1 3.1 1.4-3.1 1.4L17 33l-1.4-3.1-3.1-1.4 3.1-1.4Z"
        fill={PLAY.white}
        {...stroke(1.5)}
      />
    </svg>
  )
}

/** A2UI: an agent sending UI blocks straight onto a screen. */
export function A2uiScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="An agent describing a user interface">
      <Halo r={42} />
      <rect x="16" y="22" width="68" height="50" rx="5" fill={PLAY.white} {...stroke(2.6)} />
      <path d="M16 33h68" {...stroke(1.9)} />
      <circle cx="23" cy="27.5" r="2" fill={PLAY.orange} />
      <circle cx="30" cy="27.5" r="2" fill={PLAY.skyDeep} />
      <rect x="23" y="40" width="24" height="24" rx="3" fill={PLAY.sky} {...stroke(1.8)} />
      <path d="M27 48h16M27 54h10" {...stroke(1.6)} />
      <rect x="53" y="40" width="24" height="10" rx="2.5" fill={PLAY.orange} {...stroke(1.8)} />
      <rect x="53" y="55" width="24" height="9" rx="2.5" fill={PLAY.blush} {...stroke(1.8)} />
      <g transform="rotate(-10 50 79)">
        <rect x="34" y="70" width="32" height="13" rx="6.5" fill={PLAY.orange} {...stroke(2)} />
        <path d="M41 76.5h18" stroke={PLAY.white} strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  )
}

/** PII in agents: a shield keeping a personal card redacted. */
export function PiiScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Protecting private data in agents">
      <Halo r={42} />
      <rect x="16" y="28" width="54" height="40" rx="5" fill={PLAY.white} {...stroke(2.5)} />
      <circle cx="30" cy="45" r="6" fill={PLAY.sky} {...stroke(1.9)} />
      <path d="M22 59c1.5-5 14.5-5 16 0" fill={PLAY.sky} {...stroke(1.8)} />
      <rect x="42" y="39" width="22" height="6" rx="1.5" fill={PLAY.ink} />
      <rect x="42" y="49" width="18" height="6" rx="1.5" fill={PLAY.ink} />
      <path
        d="M68 38c9 0 15 3 15 3v16c0 12-7 20-15 24-8-4-15-12-15-24V41s6-3 15-3Z"
        fill={PLAY.orange}
        {...stroke(2.5)}
      />
      <path d="M61 58l5 5 10-10" fill="none" stroke={PLAY.white} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Edge stack: WAF, load balancer, and API gateway stacked in front. */
export function EdgeStackScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="WAF, load balancer, and API gateway layers">
      <Halo r={42} />
      <path d="M10 50h14" {...stroke(2.2)} />
      <path d="M20 46l4 4-4 4" fill="none" {...stroke(2.2)} />
      <path
        d="M36 28c6 0 11 2 11 2v17c0 10-5 17-11 21-6-4-11-11-11-21V30s5-2 11-2Z"
        fill={PLAY.orange}
        {...stroke(2.4)}
      />
      <path d="M31 48l3.5 3.5L41 44" fill="none" stroke={PLAY.white} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="52" y="24" width="16" height="52" rx="4" fill={PLAY.white} {...stroke(2.4)} />
      <path d="M56 36h8M56 50h8M56 64h8" {...stroke(2)} />
      <path d="M68 36h8M68 50h8M68 64h8" {...stroke(1.9)} />
      <rect x="76" y="30" width="13" height="12" rx="2.5" fill={PLAY.sky} {...stroke(2)} />
      <rect x="76" y="44" width="13" height="12" rx="2.5" fill={PLAY.blush} {...stroke(2)} />
      <rect x="76" y="58" width="13" height="12" rx="2.5" fill={PLAY.sky} {...stroke(2)} />
    </svg>
  )
}

/** Elastic Search: a magnifying glass over indexed shard cubes. */
export function ElasticScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Searching indexed shards">
      <Halo r={42} />
      <rect x="18" y="32" width="22" height="22" rx="3" fill={PLAY.white} {...stroke(2.3)} />
      <rect x="44" y="22" width="22" height="22" rx="3" fill={PLAY.orange} {...stroke(2.3)} />
      <rect x="28" y="58" width="22" height="22" rx="3" fill={PLAY.skyDeep} {...stroke(2.3)} />
      <circle cx="58" cy="54" r="16" fill={PLAY.white} {...stroke(2.6)} />
      <circle cx="58" cy="54" r="10" fill={PLAY.sky} {...stroke(1.8)} />
      <path d="M53 50a6 6 0 0 1 5-3" fill="none" {...stroke(1.6)} />
      <path d="M70 66l12 12" {...stroke(3.6)} />
    </svg>
  )
}

/** Web server: a browser window sending a request to a server rack. */
export function WebServerScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Browser talking to a web server">
      <Halo r={42} />
      <rect x="12" y="28" width="38" height="34" rx="4" fill={PLAY.white} {...stroke(2.4)} />
      <path d="M12 37h38" {...stroke(1.8)} />
      <rect x="18" y="43" width="26" height="12" rx="2" fill={PLAY.sky} {...stroke(1.6)} />
      <path d="M50 45h12" {...stroke(2.2)} />
      <path d="M58 41l4 4-4 4" fill="none" {...stroke(2.2)} />
      <rect x="64" y="20" width="24" height="58" rx="4" fill={PLAY.white} {...stroke(2.5)} />
      <path d="M69 32h14M69 44h14M69 56h14" {...stroke(1.8)} />
      <circle cx="72" cy="68" r="2.6" fill={PLAY.orange} />
      <circle cx="80" cy="68" r="2.6" fill={PLAY.skyDeep} />
    </svg>
  )
}

/** EchoLeak: an envelope slipping past a shield into a chat bubble. */
export function EchoLeakScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="A hidden email escaping a security shield as a chat reply">
      <Halo r={42} />
      <rect x="18" y="26" width="42" height="30" rx="4" fill={PLAY.white} {...stroke(2.4)} />
      <path d="M20 28 39 42 58 28" fill="none" {...stroke(1.9)} />
      <path d="M50 58c0-6 4-10 10-10h16c6 0 10 4 10 10v8c0 6-4 10-10 10h-6l-7 7v-7h-3c-6 0-10-4-10-10Z" fill={PLAY.sky} {...stroke(2.3)} />
      <path d="M58 60h16M58 68h9" {...stroke(1.7)} />
      <path
        d="M68 20c8 0 13 3 13 3v14c0 11-6 18-13 22-7-4-13-11-13-22V23s5-3 13-3Z"
        fill={PLAY.orange}
        {...stroke(2.3)}
      />
      <path d="M62 36l4 4 8-8" fill="none" stroke={PLAY.white} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Pick a unique playful scene for featured posts, falling back to the category scene. */
export function postScene(slug: string | null | undefined, category: string | null | undefined) {
  if (slug === 'a2ui') return A2uiScene
  if (slug === 'pii-in-agents') return PiiScene
  if (slug === 'echoleak-cve-2025-32711') return EchoLeakScene
  if (slug === 'edge-stack') return EdgeStackScene
  if (slug === 'elastic') return ElasticScene
  if (slug === 'web-server') return WebServerScene
  return guideScene(category)
}

/** Comparison tile: two columns being weighed. */
export function CompareScene({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" role="img" aria-label="Two providers side by side">
      <Halo r={42} />
      <rect x="14" y="28" width="30" height="46" rx="4" fill={PLAY.white} {...stroke(2.8)} />
      <rect x="56" y="28" width="30" height="46" rx="4" fill={PLAY.butter} {...stroke(2.8)} />
      <path d="M20 38h18M20 46h18M20 54h12" {...stroke(1.9)} />
      <path d="M62 38h18M62 46h18M62 54h12" {...stroke(1.9)} />
      <path d="M44 51h12" {...stroke(2.4)} />
      <path d="M52 47.6 56 51l-4 3.4" fill="none" {...stroke(2.4)} />
      <path d="M30 62l2.4 2.4 4.6-5" fill="none" {...stroke(2.4)} />
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/* Registry: map any item to its scene                                 */
/* ------------------------------------------------------------------ */

/** Footer wordmark: a tiny rack and card, same hand as the rest of the set. */
export function FooterMark({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 36" aria-hidden>
      <rect x="3" y="4" width="18" height="28" rx="3" fill={PLAY.white} {...stroke(2.4)} />
      <path d="M7 11h10M7 17h10M7 23h10" {...stroke(1.6)} />
      <circle cx="9.5" cy="11" r="1.3" fill={PLAY.orange} />
      <circle cx="9.5" cy="17" r="1.3" fill={PLAY.mint} />
      <circle cx="9.5" cy="23" r="1.3" fill={PLAY.butter} />
      <g transform="rotate(-10 34 20)">
        <rect x="22" y="12" width="22" height="15" rx="2.5" fill={PLAY.butter} {...stroke(2.2)} />
        <rect x="25" y="15.5" width="6" height="6" rx="1" fill={PLAY.sky} {...stroke(1.4)} />
        <circle cx="37" cy="18.5" r="3.2" fill={PLAY.orange} {...stroke(1.4)} />
      </g>
    </svg>
  )
}

/** Footer sign-off: GPU cards and a rack peeking over the bottom edge. */
export function FooterPeek({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 280 92" aria-hidden>
      <g transform="rotate(-12 58 70)">
        <rect x="18" y="28" width="78" height="52" rx="6" fill={PLAY.white} {...stroke(3.2)} />
        <rect x="28" y="40" width="22" height="22" rx="3" fill={PLAY.sky} {...stroke(2.2)} />
        <circle cx="70" cy="51" r="11" fill={PLAY.orange} {...stroke(2.2)} />
        <path d="M70 42v18M61 51h18" {...stroke(1.7)} />
        <path d="M28 72v6M38 72v6M48 72v6M58 72v6M68 72v6M78 72v6" {...stroke(2)} />
      </g>
      <rect x="108" y="10" width="64" height="82" rx="6" fill={PLAY.white} {...stroke(3.2)} />
      <path d="M120 26h40M120 40h40M120 54h40M120 68h40" {...stroke(2.1)} />
      <circle cx="128" cy="26" r="3" fill={PLAY.mint} {...stroke(1.4)} />
      <circle cx="128" cy="40" r="3" fill={PLAY.butter} {...stroke(1.4)} />
      <circle cx="128" cy="54" r="3" fill={PLAY.orange} {...stroke(1.4)} />
      <circle cx="128" cy="68" r="3" fill={PLAY.skyDeep} {...stroke(1.4)} />
      <g transform="rotate(11 222 68)">
        <rect x="184" y="30" width="78" height="52" rx="6" fill={PLAY.butter} {...stroke(3.2)} />
        <rect x="194" y="42" width="22" height="22" rx="3" fill={PLAY.white} {...stroke(2.2)} />
        <circle cx="236" cy="53" r="11" fill={PLAY.blush} {...stroke(2.2)} />
        <path d="M194 74v6M204 74v6M214 74v6M224 74v6M234 74v6M244 74v6" {...stroke(2)} />
      </g>
      <path
        d="M96 18l1.8 3.8 3.8 1.8-3.8 1.8L96 29.2l-1.8-3.8-3.8-1.8 3.8-1.8Z"
        fill={PLAY.mint}
        {...stroke(1.6)}
      />
      <path
        d="M188 14l1.6 3.4 3.4 1.6-3.4 1.6L188 24l-1.6-3.4-3.4-1.6 3.4-1.6Z"
        fill={PLAY.sky}
        {...stroke(1.6)}
      />
    </svg>
  )
}

/**
 * Footer corner mark: a small stack of review cards with a star and sparkle.
 *
 * Sits in the footer's top-right corner, where the brand column and the three
 * link columns leave a gap on a wide screen. It is a compact 130×100 drawing so
 * it fits beside the wordmark without pushing the columns down, and it reuses
 * the same ink, sky, and orange as the rest of the set.
 */
export function FooterCornerArt({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 130 100"
      role="img"
      aria-label="A stack of review cards with a score badge and a star"
    >
      {/* Back card, tilted left. */}
      <g transform="rotate(-9 44 60)">
        <rect x="16" y="30" width="58" height="56" rx="5" fill={PLAY.sky} {...stroke(2.4)} />
        <path d="M24 44h42M24 53h42M24 62h26" {...stroke(1.7)} />
      </g>

      {/* Front card, upright, with the score badge. */}
      <rect x="46" y="20" width="58" height="62" rx="5" fill={PLAY.white} {...stroke(2.6)} />
      <rect x="54" y="29" width="22" height="13" rx="2.5" fill={PLAY.orange} {...stroke(1.4)} />
      <text
        x="65"
        y="39"
        textAnchor="middle"
        fontFamily="'IBM Plex Mono', ui-monospace, monospace"
        fontSize="9"
        fontWeight="700"
        fill={PLAY.white}
      >
        4.5
      </text>
      <path d="M82 32h14M82 38h10" {...stroke(1.7)} />
      <path d="M54 52h42M54 60h42M54 68h28" {...stroke(1.6)} />
      <path
        d="m100 62 1.9 3.9 4.3.6-3.1 3 .7 4.3-3.8-2-3.8 2 .7-4.3-3.1-3 4.3-.6Z"
        fill={PLAY.orange}
        {...stroke(1.4)}
      />

      {/* Sparkles in the empty corners. */}
      <path
        d="M112 16l1.6 3.4 3.4 1.6-3.4 1.6-1.6 3.4-1.6-3.4-3.4-1.6 3.4-1.6Z"
        fill={PLAY.white}
        {...stroke(1.5)}
      />
      <path
        d="M22 14l1.3 2.8 2.8 1.3-2.8 1.3-1.3 2.8-1.3-2.8-2.8-1.3 2.8-1.3Z"
        fill={PLAY.sky}
        {...stroke(1.4)}
      />
    </svg>
  )
}

/**
 * Small mark for a footer column heading.
 * Each column gets the object it is about — a review card, a guide, a letter —
 * so the footer's headings are distinguishable at a glance rather than by
 * reading three similar labels. Drawn at 20px, so the shapes stay simple: an
 * outline and two or three interior lines.
 */
export function FooterColumnIcon({ id }: { id: 'reviews' | 'guides' | 'about' }) {
  const common = { viewBox: '0 0 24 24', width: 20, height: 20, 'aria-hidden': true } as const
  if (id === 'reviews') {
    return (
      <svg {...common}>
        <rect x="3.5" y="3" width="17" height="18" rx="2.5" fill={PLAY.white} {...stroke(2)} />
        <path d="M7 8h10M7 12h10M7 16h6" {...stroke(1.5)} />
        <circle cx="16.5" cy="16" r="3.4" fill={PLAY.orange} {...stroke(1.4)} />
      </svg>
    )
  }
  if (id === 'guides') {
    return (
      <svg {...common}>
        <path
          d="M4 5h7c1.6 0 2.6 1 2.6 2.4V20c0-1.5-1-2.4-2.6-2.4H4Z"
          fill={PLAY.white}
          {...stroke(2)}
        />
        <path
          d="M20 5h-7c-1.6 0-2.6 1-2.6 2.4V20c0-1.5 1-2.4 2.6-2.4H20Z"
          fill={PLAY.sky}
          {...stroke(2)}
        />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" fill={PLAY.white} {...stroke(2)} />
      <path d="M3.6 6.6 12 13l8.4-6.4" fill="none" {...stroke(1.6)} />
    </svg>
  )
}

/** Bottom-tab drawings, same ink, orange, and sky halo as the page art. */
export function NavTabIcon({ id }: { id: 'home' | 'reviews' | 'guides' | 'blog' | 'about' }) {
  const common = { viewBox: '0 0 40 40', width: 34, height: 34, 'aria-hidden': true } as const
  if (id === 'home') {
    return (
      <svg {...common}>
        <circle cx="20" cy="21" r="15" fill={PLAY.sky} />
        <path d="M9 20.5 20 11l11 9.5V31H9Z" fill={PLAY.orange} {...stroke(1.7)} />
        <path d="M16.5 31v-7h7v7" fill={PLAY.white} {...stroke(1.5)} />
      </svg>
    )
  }
  if (id === 'reviews') {
    return (
      <svg {...common}>
        <circle cx="20" cy="21" r="15" fill={PLAY.sky} />
        <rect x="10" y="9" width="20" height="24" rx="3" fill={PLAY.white} {...stroke(1.7)} />
        <path d="M14 15h12M14 19.5h8" {...stroke(1.4)} />
        <path
          d="m20 23.2 1.2 2.5 2.7.3-2 1.9.6 2.6-2.5-1.4-2.5 1.4.6-2.6-2-1.9 2.7-.3Z"
          fill={PLAY.orange}
          {...stroke(1.2)}
        />
      </svg>
    )
  }
  if (id === 'guides') {
    return (
      <svg {...common}>
        <circle cx="20" cy="21" r="15" fill={PLAY.sky} />
        <path
          d="M8 14c4-3 8-3 12 0 4-3 8-3 12 0v16c-4-2.4-8-2.4-12 0-4-2.4-8-2.4-12 0Z"
          fill={PLAY.orange}
          {...stroke(1.7)}
        />
        <path d="M20 14v16" {...stroke(1.4)} />
        <path d="M11.5 18.5h5M23.5 18.5h5" stroke={PLAY.white} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    )
  }
  if (id === 'blog') {
    return (
      <svg {...common}>
        <circle cx="20" cy="21" r="15" fill={PLAY.sky} />
        <g transform="rotate(-4 19 20)">
          <rect x="9.5" y="9.5" width="19" height="22" rx="3" fill={PLAY.white} {...stroke(1.7)} />
          <rect x="12.5" y="13" width="13" height="6" rx="1.2" fill={PLAY.orange} {...stroke(1.3)} />
          <path d="M12.5 22.5h13M12.5 26.5h9" {...stroke(1.3)} />
        </g>
        <path
          d="M30 9l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1Z"
          fill={PLAY.white}
          {...stroke(1.2)}
        />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <circle cx="20" cy="21" r="15" fill={PLAY.sky} />
      <circle cx="20" cy="15.5" r="5" fill={PLAY.mint} {...stroke(1.6)} />
      <path d="M11 30c1.6-5 4.6-7.4 9-7.4s7.4 2.4 9 7.4" fill={PLAY.orange} {...stroke(1.6)} />
    </svg>
  )
}

/**
 * Share icons.
 *
 * Same hand as the tab icons — ink outline, flat fill, a small sky halo — but
 * drawn at 18px for a pill button. The shapes are the recognisable ones: a link
 * for copy, the X wordmark for X, and a lower-case "in" for LinkedIn.
 *
 * The X is deliberately not a cross in a circle. Two thin crossed strokes read
 * as "close" or "cancel", which is the opposite of what the button does. The
 * brand mark is a single solid black shape with four wedge-cut arms, so it is
 * drawn that way: solid ink, no halo, nothing that could be mistaken for a
 * dismiss control.
 */
export function ShareIcon({ id }: { id: 'copy' | 'x' | 'linkedin' }) {
  const common = { viewBox: '0 0 24 24', width: 18, height: 18, 'aria-hidden': true } as const

  if (id === 'copy') {
    return (
      <svg {...common}>
        <path
          d="M10 7.5h7.5A1.5 1.5 0 0 1 19 9v8.5a1.5 1.5 0 0 1-1.5 1.5H9a1.5 1.5 0 0 1-1.5-1.5V9A1.5 1.5 0 0 1 9 7.5Z"
          fill={PLAY.white}
          {...stroke(1.7)}
        />
        <path
          d="M15 7.5V6A1.5 1.5 0 0 0 13.5 4.5H6A1.5 1.5 0 0 0 4.5 6v7.5A1.5 1.5 0 0 0 6 15h2.5"
          fill="none"
          {...stroke(1.7)}
        />
      </svg>
    )
  }

  if (id === 'x') {
    /*
     * The X wordmark, drawn as two solid crossing bars.
     *
     * The first attempt used the official logo path, which has a thin counter
     * cut out of each arm. At 18px that counter is about one pixel, so the mark
     * renders as an outlined cross — indistinguishable from a close button. Two
     * heavy bars read as the brand at this size, and the slight taper keeps it
     * from looking like a plain multiplication sign.
     */
    return (
      <svg {...common}>
        <path
          d="M4.4 3.2h3.5l4.1 5.5 4.6-5.5h3.1l-6.3 7.5 6.8 9h-3.5l-4.4-5.9-5 5.9H4.2l6.7-8-6.5-8.5Z"
          fill={PLAY.ink}
        />
      </svg>
    )
  }

  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8.5" fill={PLAY.sky} {...stroke(1.5)} />
      <path
        d="M8.6 10.4v5.2M8.6 8.6v.1M11.6 15.6v-5.2M11.6 12.6c0-1.2.7-2 1.9-2 1.1 0 1.7.7 1.7 1.9v3.1"
        fill="none"
        {...stroke(1.6)}
      />
    </svg>
  )
}

/**
 * Webcam — a monitor-mounted camera with its shutter half-drawn.
 *
 * Drawn for the C960 Ultra review, but generic to the category: the shape is a
 * monitor lip with a cylindrical camera clipped over it, which is what any
 * webcam looks like on a desk. The shutter is the one detail worth drawing,
 * because it is the reason this review exists.
 */
export function WebcamScene({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      role="img"
      aria-label="A webcam clipped to a monitor, with a sliding privacy shutter"
    >
      <Halo r={42} />
      {/* Monitor: a slab with a lip, so the camera has something to sit on. */}
      <rect x="14" y="30" width="72" height="46" rx="4" fill={PLAY.white} {...stroke()} />
      <rect x="20" y="36" width="60" height="34" rx="2" fill={PLAY.sky} {...stroke(2.1)} />
      <path d="M30 52h26M30 59h16" fill="none" {...stroke(1.8)} />
      <path d="M38 76v8M62 76v8" {...stroke(2.4)} />
      <path d="M30 84h40" {...stroke(2.4)} />

      {/* The camera body, sitting over the monitor's top edge. */}
      <g transform="rotate(-4 50 24)">
        <rect x="30" y="13" width="40" height="20" rx="6" fill={PLAY.white} {...stroke(2.6)} />
        {/* Lens barrel and glass. */}
        <circle cx="50" cy="23" r="7.4" fill={PLAY.ink} {...stroke(2.4)} />
        <circle cx="50" cy="23" r="4" fill={PLAY.skyDeep} {...stroke(1.5)} />
        <circle cx="47.6" cy="20.6" r="1.4" fill={PLAY.white} />
        {/* The shutter, drawn half across the lens. */}
        <path
          d="M50 15.6a7.4 7.4 0 0 1 0 14.8Z"
          fill={PLAY.orange}
          {...stroke(1.9)}
        />
        <path d="M56.6 23h6.2" fill="none" {...stroke(1.8)} />
      </g>

      {/* Status dot, and a small sparkle for the set's shared vocabulary. */}
      <circle cx="35.5" cy="20.5" r="1.7" fill={PLAY.mint} />
      <path
        d="M82 24l1.4 3.1 3.1 1.4-3.1 1.4L82 33l-1.4-3.1-3.1-1.4 3.1-1.4Z"
        fill={PLAY.butter}
        {...stroke(1.6)}
      />
    </svg>
  )
}

/**
 * AI coding model — a model picker with one row switched on.
 *
 * Drawn for the DeepSeek review, but generic to the category: the thing being
 * reviewed is a model in a list, and the only visible fact about it is that it
 * is enabled. The orange row is the one under review.
 */
export function ModelSwitchScene({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      role="img"
      aria-label="A model list with one row switched on"
    >
      <Halo r={42} />
      <rect x="14" y="20" width="72" height="60" rx="4" fill={PLAY.white} {...stroke()} />
      <path d="M14 32h72" {...stroke(2.1)} />
      <circle cx="21" cy="26" r="1.5" fill={PLAY.orange} />
      <circle cx="26" cy="26" r="1.5" fill={PLAY.skyDeep} />

      {/* Two unselected rows, then the selected one. */}
      <rect x="21" y="39" width="58" height="9" rx="2" fill={PLAY.sky} {...stroke(1.6)} />
      <circle cx="71" cy="43.5" r="2.6" fill={PLAY.white} {...stroke(1.4)} />
      <rect x="21" y="52" width="58" height="9" rx="2" fill={PLAY.sky} {...stroke(1.6)} />
      <circle cx="71" cy="56.5" r="2.6" fill={PLAY.white} {...stroke(1.4)} />

      {/* The row in use. */}
      <rect x="21" y="65" width="58" height="10" rx="2" fill={PLAY.orange} {...stroke(1.8)} />
      <circle cx="72" cy="70" r="3" fill={PLAY.white} {...stroke(1.5)} />

      <path
        d="M84 18l1.4 3.1 3.1 1.4-3.1 1.4L84 27l-1.4-3.1-3.1-1.4 3.1-1.4Z"
        fill={PLAY.butter}
        {...stroke(1.6)}
      />
    </svg>
  )
}

/**
 * Earbuds — an open charging case holding a pair of hooked earbuds.
 *
 * The ear hooks are drawn large because they are what this category's first
 * review is about.
 */
export function EarbudsScene({ className = '' }: { className?: string }) {
  const hook = 'M38 52c-4-7-15-6-17 2s4 14 13 13'
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      role="img"
      aria-label="An open charging case holding a pair of earbuds with ear hooks"
    >
      <Halo r={42} />
      {/* Lid, tilted open behind the case. */}
      <g transform="rotate(-6 50 44)">
        <rect x="16" y="18" width="68" height="26" rx="13" fill={PLAY.white} {...stroke(2.6)} />
        <rect x="23" y="24" width="54" height="14" rx="7" fill={PLAY.sky} {...stroke(2)} />
      </g>

      {/* Case. */}
      <rect x="12" y="42" width="76" height="38" rx="19" fill={PLAY.white} {...stroke(2.6)} />
      <rect x="17" y="46" width="66" height="27" rx="13.5" fill={PLAY.sky} {...stroke(2)} />

      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? 'translate(100 0) scale(-1 1)' : undefined}>
          <path d={hook} fill="none" stroke={PLAY.ink} strokeWidth="5.6" strokeLinecap="round" />
          <path d={hook} fill="none" stroke={PLAY.white} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="38" cy="58" r="7.6" fill={PLAY.orange} {...stroke(2.6)} />
          <path d="M34.5 55.5a4.5 4.5 0 0 1 4-1.6" fill="none" stroke={PLAY.white} strokeWidth="1.3" strokeLinecap="round" />
        </g>
      ))}

      <circle cx="47" cy="76.5" r="1.2" fill={PLAY.skyDeep} />
      <circle cx="50.5" cy="76.5" r="1.2" fill={PLAY.skyDeep} />
      <circle cx="54" cy="76.5" r="1.2" fill={PLAY.orange} />

      <path
        d="M86 16l1.4 3.1 3.1 1.4-3.1 1.4L86 25l-1.4-3.1-3.1-1.4 3.1-1.4Z"
        fill={PLAY.butter}
        {...stroke(1.6)}
      />
    </svg>
  )
}

/**
 * Category → scene, for review hubs and cards that belong to a category rather
 * than to one provider. Separate from `guideScene`, which maps guide topics.
 *
 * This replaced a provider-slug registry. A review's illustration should say
 * what kind of product it is, not which vendor made it, and the registry only
 * had entries for the three GPU clouds that used to be reviewed here.
 */
export function reviewCategoryScene(category: string | null | undefined) {
  if (category === 'webcams') return WebcamScene
  if (category === 'earbuds') return EarbudsScene
  if (category === 'ai-models') return ModelSwitchScene
  if (category === 'gpu-cloud') return InferenceScene
  return PickScene
}
