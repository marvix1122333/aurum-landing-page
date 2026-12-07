import { useId } from 'react'
import type { StudyKind, Watch } from '../../data/watches'

export type { StudyKind }

type Palette = {
  light: string
  mid: string
  dark: string
  edge: string
}

type DialPalette = {
  base: string
  deep: string
  text: string
}

const METALS: Record<string, Palette> = {
  gold: {
    light: 'var(--metal-gold-light)',
    mid: 'var(--metal-gold-mid)',
    dark: 'var(--metal-gold-dark)',
    edge: 'var(--metal-gold-edge)',
  },
  rose: {
    light: 'var(--metal-rose-light)',
    mid: 'var(--metal-rose-mid)',
    dark: 'var(--metal-rose-dark)',
    edge: 'var(--metal-rose-edge)',
  },
  steel: {
    light: 'var(--metal-steel-light)',
    mid: 'var(--metal-steel-mid)',
    dark: 'var(--metal-steel-dark)',
    edge: 'var(--metal-steel-edge)',
  },
  dark: {
    light: 'var(--metal-dark-light)',
    mid: 'var(--metal-dark-mid)',
    dark: 'var(--metal-dark-dark)',
    edge: 'var(--metal-dark-edge)',
  },
  diamond: {
    light: 'var(--metal-diamond-light)',
    mid: 'var(--metal-diamond-mid)',
    dark: 'var(--metal-diamond-dark)',
    edge: 'var(--metal-diamond-edge)',
  },
}

const DIALS: Record<string, DialPalette> = {
  black: {
    base: 'var(--dial-black-base)',
    deep: 'var(--dial-black-deep)',
    text: 'var(--gold-light)',
  },
  blue: {
    base: 'var(--dial-blue-base)',
    deep: 'var(--dial-blue-deep)',
    text: 'var(--gold-light)',
  },
  green: {
    base: 'var(--dial-green-base)',
    deep: 'var(--dial-green-deep)',
    text: 'var(--gold-light)',
  },
  silver: {
    base: 'var(--dial-silver-base)',
    deep: 'var(--dial-silver-deep)',
    text: 'var(--ink-on-gold)',
  },
  gold: {
    base: 'var(--dial-gold-base)',
    deep: 'var(--dial-gold-deep)',
    text: 'var(--gold-light)',
  },
  grey: {
    base: 'var(--dial-grey-base)',
    deep: 'var(--dial-grey-deep)',
    text: 'var(--gold-light)',
  },
}

function metalFor(watch: Watch): Palette {
  const source = `${watch.finish} ${watch.material}`.toLowerCase()
  if (source.includes('rose')) return METALS.rose
  if (source.includes('diamond')) return METALS.diamond
  if (source.includes('ceramic') || source.includes('black')) return METALS.dark
  if (source.includes('steel')) return METALS.steel
  return METALS.gold
}

function dialFor(watch: Watch): DialPalette {
  const colour = watch.dialColor.toLowerCase()
  if (colour.includes('blue')) return DIALS.blue
  if (colour.includes('green')) return DIALS.green
  if (colour.includes('black') || colour.includes('onyx')) return DIALS.black
  if (
    colour.includes('silver') ||
    colour.includes('white') ||
    colour.includes('ivory') ||
    colour.includes('champagne')
  ) {
    return DIALS.silver
  }
  if (colour.includes('gold')) return DIALS.gold
  if (colour.includes('grey') || colour.includes('gray')) return DIALS.grey
  return DIALS.black
}

const RAD = Math.PI / 180

/** A point on a dial: 0° is twelve o'clock, clockwise. */
function point(cx: number, cy: number, radius: number, degrees: number) {
  const angle = (degrees - 90) * RAD
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)] as const
}

/** An Archimedean spiral, used for the balance spring. */
function spiral(cx: number, cy: number, start: number, end: number, turns: number) {
  const steps = 260
  let path = ''
  for (let index = 0; index <= steps; index += 1) {
    const progress = index / steps
    const radius = start + (end - start) * progress
    const [x, y] = point(cx, cy, radius, progress * turns * 360)
    path += `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`
  }
  return path
}

type WatchStudyProps = {
  watch: Watch
  study: StudyKind
  alt: string
  className?: string
  /** Inside a labelled button the artwork is redundant to the accessible name. */
  decorative?: boolean
}

/**
 * Bespoke technical studies for the gallery's close views.
 *
 * The catalogue photographs are 1200px frames, so cropping them into macro
 * views only magnifies soft pixels. These plates are drawn in vector instead:
 * gold linework over a dark ground, scaled from an 88px thumbnail to a 4×
 * lightbox zoom without losing an edge. The Full view stays a photograph.
 */
export function WatchStudy({
  watch,
  study,
  alt,
  className = '',
  decorative = false,
}: WatchStudyProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const metal = metalFor(watch)
  const dial = dialFor(watch)

  return (
    <div className={`relative overflow-hidden bg-background ${className}`}>
      <svg
        viewBox="0 0 800 1000"
        preserveAspectRatio="xMidYMid slice"
        role={decorative ? 'presentation' : 'img'}
        aria-label={decorative ? undefined : alt}
        aria-hidden={decorative || undefined}
        className="block h-full w-full"
      >
        {!decorative && <title>{alt}</title>}
        <PlateBackdrop uid={uid} />
        {study === 'dial' && <DialPlate uid={uid} watch={watch} metal={metal} dial={dial} />}
        {study === 'case' && <CasePlate uid={uid} watch={watch} metal={metal} dial={dial} />}
        {study === 'detail' && <DetailPlate uid={uid} watch={watch} metal={metal} />}
      </svg>
    </div>
  )
}

function PlateBackdrop({ uid }: { uid: string }) {
  return (
    <>
      <defs>
        <radialGradient id={`${uid}-bg`} cx="50%" cy="36%" r="82%">
          <stop offset="0%" stopColor="var(--plate-glow)" />
          <stop offset="52%" stopColor="var(--plate-bg)" />
          <stop offset="100%" stopColor="var(--background)" />
        </radialGradient>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
        </radialGradient>
        <pattern
          id={`${uid}-mesh`}
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="9"
            stroke="var(--gold)"
            strokeOpacity="0.16"
            strokeWidth="0.8"
          />
          <line
            x1="4.5"
            y1="0"
            x2="4.5"
            y2="9"
            stroke="var(--ink)"
            strokeOpacity="0.04"
            strokeWidth="0.8"
          />
        </pattern>
        <pattern
          id={`${uid}-hatch`}
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="9"
            stroke="var(--plate-line)"
            strokeOpacity="0.65"
            strokeWidth="0.9"
          />
        </pattern>
        <pattern
          id={`${uid}-perlage`}
          width="38"
          height="38"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="9"
            cy="9"
            r="7.5"
            fill="none"
            stroke="var(--plate-line)"
            strokeOpacity="0.32"
            strokeWidth="0.8"
          />
          <circle
            cx="28"
            cy="28"
            r="7.5"
            fill="none"
            stroke="var(--plate-line)"
            strokeOpacity="0.24"
            strokeWidth="0.8"
          />
        </pattern>
        <pattern
          id={`${uid}-stripes`}
          width="18"
          height="18"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(30)"
        >
          <rect width="18" height="18" fill="var(--metal-gold-dark)" />
          <rect y="0" width="18" height="7" fill="var(--metal-gold-mid)" opacity="0.34" />
          <line
            x1="0"
            y1="7.5"
            x2="18"
            y2="7.5"
            stroke="var(--metal-gold-light)"
            strokeOpacity="0.3"
            strokeWidth="0.7"
          />
        </pattern>
        <pattern
          id={`${uid}-brush`}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="0"
            x2="0"
            y2="4"
            stroke="var(--ink)"
            strokeOpacity="0.05"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="800" height="1000" fill={`url(#${uid}-bg)`} />
      <ellipse cx="400" cy="430" rx="330" ry="350" fill={`url(#${uid}-aura)`} />
    </>
  )
}

function PlateChrome({
  watch,
  studyLabel,
}: {
  watch: Watch
  studyLabel: string
}) {
  return (
    <g fontFamily="var(--font-family-body)">
      {[
        [48, 48, 1, 1],
        [752, 48, -1, 1],
        [48, 924, 1, -1],
        [752, 924, -1, -1],
      ].map(([x, y, sx, sy]) => (
        <g
          key={`${x}-${y}`}
          stroke="var(--gold)"
          strokeOpacity="0.38"
          strokeWidth="0.8"
          vectorEffect="non-scaling-stroke"
        >
          <line x1={x} y1={y} x2={x + 18 * sx} y2={y} />
          <line x1={x} y1={y} x2={x} y2={y + 18 * sy} />
        </g>
      ))}

      <line
        x1="48"
        y1="852"
        x2="752"
        y2="852"
        stroke="var(--plate-line)"
        strokeOpacity="0.55"
        strokeWidth="0.8"
      />

      <text x="48" y="876" fontSize="9.5" letterSpacing="2.6" fill="var(--gold)">
        {studyLabel}
      </text>
      <text
        x="752"
        y="876"
        textAnchor="end"
        fontSize="9.5"
        letterSpacing="2.6"
        fill="var(--ink-muted)"
      >
        {watch.ref} · 2026
      </text>
      <text
        x="48"
        y="898"
        fontSize="8"
        letterSpacing="2.2"
        fill="var(--ink-muted)"
        fillOpacity="0.72"
      >
        AURUM HORLOGERIE
      </text>
      <text
        x="752"
        y="898"
        textAnchor="end"
        fontSize="8"
        letterSpacing="2.2"
        fill="var(--ink-muted)"
        fillOpacity="0.72"
      >
        SWISS MADE
      </text>
    </g>
  )
}

function Callout({
  x,
  y,
  anchor = 'start',
  label,
  from,
  to,
}: {
  x: number
  y: number
  anchor?: 'start' | 'middle' | 'end'
  label: string
  from: readonly [number, number]
  to: readonly [number, number]
}) {
  return (
    <g fontFamily="var(--font-family-body)">
      <text
        x={x}
        y={y}
        textAnchor={anchor}
        fontSize="9.5"
        letterSpacing="2.3"
        fill="var(--gold)"
        fillOpacity="0.9"
      >
        {label}
      </text>
      <line
        x1={from[0]}
        y1={from[1]}
        x2={to[0]}
        y2={to[1]}
        stroke="var(--gold)"
        strokeOpacity="0.4"
        strokeWidth="0.8"
        vectorEffect="non-scaling-stroke"
      />
      <circle
        cx={to[0]}
        cy={to[1]}
        r="2.4"
        fill="none"
        stroke="var(--gold)"
        strokeOpacity="0.7"
        strokeWidth="0.8"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  )
}

/* -------------------------------------------------------------------------- */
/* Dial                                                                        */
/* -------------------------------------------------------------------------- */

function DialPlate({
  uid,
  watch,
  metal,
  dial,
}: {
  uid: string
  watch: Watch
  metal: Palette
  dial: DialPalette
}) {
  const cx = 400
  const cy = 455
  const caseRadius = 252
  const dialRadius = 238

  return (
    <>
      <defs>
        <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={metal.light} />
          <stop offset="28%" stopColor={metal.mid} />
          <stop offset="54%" stopColor={metal.dark} />
          <stop offset="72%" stopColor={metal.mid} />
          <stop offset="100%" stopColor={metal.edge} />
        </linearGradient>
        <radialGradient id={`${uid}-dial`} cx="42%" cy="36%" r="72%">
          <stop offset="0%" stopColor={dial.base} />
          <stop offset="68%" stopColor={dial.base} />
          <stop offset="100%" stopColor={dial.deep} />
        </radialGradient>
        <linearGradient id={`${uid}-strap`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--background)" stopOpacity="0" />
          <stop offset="12%" stopColor="var(--surface-card)" />
          <stop offset="70%" stopColor="var(--surface-raised)" />
          <stop offset="100%" stopColor="var(--background)" stopOpacity="0.1" />
        </linearGradient>
        <clipPath id={`${uid}-dial-clip`}>
          <circle cx={cx} cy={cy} r={dialRadius} />
        </clipPath>
        <clipPath id={`${uid}-strap-clip`}>
          <rect x="326" y="64" width="148" height="146" rx="10" />
          <rect x="326" y="690" width="148" height="140" rx="10" />
        </clipPath>
        <radialGradient id={`${uid}-bezel`} cx="36%" cy="26%" r="70%">
          <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.5" />
          <stop offset="42%" stopColor="var(--ink)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--background)" stopOpacity="0.55" />
        </radialGradient>
      </defs>

      {/* Strap stubs, cropped like a macro photograph. */}
      <g clipPath={`url(#${uid}-strap-clip)`}>
        <rect x="326" y="64" width="148" height="146" fill={`url(#${uid}-strap)`} />
        <rect x="326" y="690" width="148" height="140" fill={`url(#${uid}-strap)`} />
        <rect x="326" y="64" width="148" height="766" fill={`url(#${uid}-mesh)`} />
        <line x1="334" y1="64" x2="334" y2="830" stroke="var(--gold)" strokeOpacity="0.35" />
        <line x1="466" y1="64" x2="466" y2="830" stroke="var(--gold)" strokeOpacity="0.35" />
      </g>

      {/* Lugs. */}
      <g fill={`url(#${uid}-metal)`} stroke={metal.edge} strokeWidth="1">
        <path d="M 324 152 L 372 144 L 390 246 L 346 256 Z" />
        <path d="M 476 152 L 428 144 L 410 246 L 454 256 Z" />
        <path d="M 324 758 L 372 766 L 390 664 L 346 654 Z" />
        <path d="M 476 758 L 428 766 L 410 664 L 454 654 Z" />
      </g>

      {/* Case band. */}
      <circle
        cx={cx}
        cy={cy}
        r={caseRadius}
        fill="none"
        stroke={`url(#${uid}-metal)`}
        strokeWidth="27"
      />
      <circle
        cx={cx}
        cy={cy}
        r={caseRadius}
        fill="none"
        stroke={`url(#${uid}-bezel)`}
        strokeWidth="27"
      />
      <circle
        cx={cx}
        cy={cy}
        r={caseRadius}
        fill="none"
        stroke={`url(#${uid}-brush)`}
        strokeWidth="27"
      />
      <circle
        cx={cx}
        cy={cy}
        r={caseRadius + 13}
        fill="none"
        stroke="var(--gold)"
        strokeOpacity="0.5"
        strokeWidth="1"
      />
      <circle
        cx={cx}
        cy={cy}
        r={caseRadius - 14}
        fill="none"
        stroke={metal.edge}
        strokeOpacity="0.8"
        strokeWidth="1.2"
      />

      {/* Crown. */}
      <g>
        <rect x="634" y="446" width="30" height="18" fill={`url(#${uid}-metal)`} />
        <rect
          x="662"
          y="422"
          width="40"
          height="66"
          rx="8"
          fill={`url(#${uid}-metal)`}
          stroke={metal.edge}
          strokeWidth="1"
        />
        {Array.from({ length: 7 }).map((_, index) => (
          <line
            key={index}
            x1={668 + index * 4.6}
            y1="427"
            x2={668 + index * 4.6}
            y2="483"
            stroke={metal.edge}
            strokeOpacity="0.65"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Dial. */}
      <circle cx={cx} cy={cy} r={dialRadius} fill={`url(#${uid}-dial)`} />
      <g clipPath={`url(#${uid}-dial-clip)`}>
        {Array.from({ length: 60 }).map((_, index) => {
          const major = index % 5 === 0
          return (
            <line
              key={index}
              x1={cx}
              y1={cy - dialRadius + 2}
              x2={cx}
              y2={cy - dialRadius + (major ? 17 : 9)}
              stroke={dial.text}
              strokeOpacity={major ? 0.72 : 0.32}
              strokeWidth={major ? 2 : 0.9}
              transform={`rotate(${index * 6} ${cx} ${cy})`}
            />
          )
        })}

        {Array.from({ length: 36 }).map((_, index) => {
          const [x1, y1] = point(cx, cy, 36, index * 10)
          const [x2, y2] = point(cx, cy, dialRadius - 18, index * 10)
          return (
            <line
              key={index}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={dial.text}
              strokeOpacity={index % 3 === 0 ? 0.16 : 0.06}
              strokeWidth="0.9"
            />
          )
        })}

        <circle
          cx={cx}
          cy={cy}
          r={dialRadius - 26}
          fill="none"
          stroke={dial.text}
          strokeOpacity="0.22"
          strokeWidth="0.8"
        />
      </g>

      {/* Applied indices. */}
      <g>
        {Array.from({ length: 12 }).map((_, index) => (
          <rect
            key={index}
            x={cx - 4}
            y={cy - 198}
            width="8"
            height="27"
            rx="1.6"
            fill={`url(#${uid}-metal)`}
            stroke={metal.edge}
            strokeWidth="0.7"
            transform={`rotate(${index * 30} ${cx} ${cy})`}
          />
        ))}
      </g>

      {/* Wordmark. */}
      <g fontFamily="var(--font-family-serif)">
        <text
          x={cx}
          y="368"
          textAnchor="middle"
          fontSize="21"
          letterSpacing="5.5"
          fill={dial.text}
        >
          AURUM
        </text>
        <text
          x={cx}
          y="386"
          textAnchor="middle"
          fontFamily="var(--font-family-body)"
          fontSize="7.5"
          letterSpacing="3.4"
          fill={dial.text}
          fillOpacity="0.72"
        >
          GENÈVE
        </text>
        <text
          x={cx}
          y="538"
          textAnchor="middle"
          fontFamily="var(--font-family-body)"
          fontSize="7"
          letterSpacing="2.8"
          fill={dial.text}
          fillOpacity="0.66"
        >
          SWISS MADE
        </text>
      </g>

      {/* Hands at ten past ten. */}
      <g transform={`rotate(305 ${cx} ${cy})`}>
        <path
          d={`M ${cx - 5} ${cy} L ${cx - 1.8} ${cy - 88} L ${cx} ${cy - 130} L ${cx + 1.8} ${cy - 88} L ${cx + 5} ${cy} Z`}
          fill={`url(#${uid}-metal)`}
          stroke={metal.edge}
          strokeWidth="0.7"
        />
      </g>
      <g transform={`rotate(60 ${cx} ${cy})`}>
        <path
          d={`M ${cx - 4} ${cy} L ${cx - 1.4} ${cy - 136} L ${cx} ${cy - 192} L ${cx + 1.4} ${cy - 136} L ${cx + 4} ${cy} Z`}
          fill={`url(#${uid}-metal)`}
          stroke={metal.edge}
          strokeWidth="0.7"
        />
      </g>
      <g transform={`rotate(210 ${cx} ${cy})`}>
        <line
          x1={cx}
          y1={cy + 34}
          x2={cx}
          y2={cy - 198}
          stroke="var(--gold)"
          strokeWidth="1.5"
        />
        <circle cx={cx} cy={cy + 34} r="4" fill="var(--gold)" />
      </g>
      <circle cx={cx} cy={cy} r="13" fill={`url(#${uid}-metal)`} stroke={metal.edge} />
      <circle cx={cx} cy={cy} r="4.5" fill="var(--plate-bg)" />

      {/* Callouts. */}
      <Callout x={64} y={170} label="SAPPHIRE · AR" from={[64, 182]} to={[222, 277]} />
      <Callout
        x={736}
        y={170}
        anchor="end"
        label={watch.material.toUpperCase()}
        from={[736, 182]}
        to={[578, 277]}
      />
      <Callout
        x={64}
        y={646}
        label={`${watch.dialColor.toUpperCase()} DIAL`}
        from={[64, 634]}
        to={[224, 606]}
      />

      <PlateChrome watch={watch} studyLabel="DIAL STUDY · 40 MM" />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Case cross-section                                                          */
/* -------------------------------------------------------------------------- */

function CasePlate({
  uid,
  watch,
  metal,
  dial,
}: {
  uid: string
  watch: Watch
  metal: Palette
  dial: DialPalette
}) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={metal.light} />
          <stop offset="20%" stopColor={metal.mid} />
          <stop offset="56%" stopColor={metal.dark} />
          <stop offset="84%" stopColor={metal.mid} />
          <stop offset="100%" stopColor={metal.edge} />
        </linearGradient>
        <linearGradient id={`${uid}-crystal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--metal-steel-light)" stopOpacity="0.4" />
          <stop offset="52%" stopColor="var(--metal-steel-light)" stopOpacity="0.07" />
          <stop offset="100%" stopColor="var(--metal-steel-light)" stopOpacity="0.26" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="var(--glow)" stopOpacity="0.5" />
          <stop offset="100%" stopColor="var(--glow)" stopOpacity="0" />
        </radialGradient>
        <clipPath id={`${uid}-case`}>
          <path d="M 196 450 L 604 450 Q 630 450 637 476 L 644 492 L 644 556 L 637 570 Q 630 596 604 596 L 196 596 Q 170 596 163 570 L 156 556 L 156 492 L 163 476 Q 170 450 196 450 Z" />
        </clipPath>
        <clipPath id={`${uid}-movement`}>
          <rect x="242" y="470" width="316" height="62" rx="4" />
        </clipPath>
      </defs>

      {/* Ghost numeral, a house motif. */}
      <text
        x="400"
        y="820"
        textAnchor="middle"
        fontFamily="var(--font-family-condensed)"
        fontSize="230"
        fill="none"
        stroke="var(--border)"
        strokeWidth="1.2"
        opacity="0.7"
      >
        40
      </text>

      <ellipse cx="400" cy="510" rx="330" ry="180" fill={`url(#${uid}-glow)`} />

      {/* Sapphire crystal, a domed lens in section. */}
      <path
        d="M 186 450 Q 400 372 614 450 Q 400 404 186 450 Z"
        fill={`url(#${uid}-crystal)`}
        stroke="var(--metal-steel-light)"
        strokeOpacity="0.85"
        strokeWidth="2"
      />
      <path
        d="M 186 450 Q 400 372 614 450"
        fill="none"
        stroke="var(--ink)"
        strokeOpacity="0.45"
        strokeWidth="0.9"
      />
      <path
        d="M 214 442 Q 400 382 586 442"
        fill="none"
        stroke="var(--metal-steel-light)"
        strokeOpacity="0.3"
        strokeWidth="0.9"
      />
      <path
        d="M 258 430 Q 400 394 542 430"
        fill="none"
        stroke="var(--metal-steel-light)"
        strokeOpacity="0.16"
        strokeWidth="0.9"
      />

      {/* Case band in section. */}
      <path
        d="M 196 450 L 604 450 Q 630 450 637 476 L 644 492 L 644 556 L 637 570 Q 630 596 604 596 L 196 596 Q 170 596 163 570 L 156 556 L 156 492 L 163 476 Q 170 450 196 450 Z"
        fill={`url(#${uid}-metal)`}
        stroke={metal.edge}
        strokeWidth="1.4"
      />

      {/* Cut faces: diagonal hatching inside both ends of the band. */}
      <g clipPath={`url(#${uid}-case)`}>
        <rect
          x="156"
          y="450"
          width="42"
          height="146"
          fill={`url(#${uid}-hatch)`}
          opacity="0.85"
        />
        <rect
          x="602"
          y="450"
          width="42"
          height="146"
          fill={`url(#${uid}-hatch)`}
          opacity="0.85"
        />
        <line
          x1="156"
          y1="450"
          x2="642"
          y2="596"
          stroke="var(--ink)"
          strokeOpacity="0.06"
          strokeWidth="0.8"
        />
        <path
          d="M 156 453 L 644 453"
          stroke={metal.light}
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M 156 591 L 644 591"
          stroke={metal.edge}
          strokeOpacity="0.55"
          strokeWidth="1.6"
        />
        {Array.from({ length: 13 }).map((_, index) => (
          <line
            key={index}
            x1={168 + index * 37}
            y1="450"
            x2={168 + index * 37}
            y2="596"
            stroke="var(--ink)"
            strokeOpacity="0.035"
            strokeWidth="1"
          />
        ))}
      </g>

      {/* Dial and the movement cavity beneath the crystal. */}
      <rect
        x="238"
        y="462"
        width="324"
        height="76"
        rx="5"
        fill="var(--plate-bg)"
        stroke={metal.edge}
        strokeOpacity="0.7"
        strokeWidth="0.8"
      />
      <rect x="224" y="451" width="352" height="14" rx="2" fill={dial.base} stroke={dial.deep} />
      <line
        x1="228"
        y1="452.5"
        x2="572"
        y2="452.5"
        stroke="var(--metal-steel-light)"
        strokeOpacity="0.22"
        strokeWidth="0.9"
      />
      {Array.from({ length: 9 }).map((_, index) => (
        <rect
          key={index}
          x={262 + index * 33}
          y="454"
          width="3"
          height="8"
          fill={dial.text}
          opacity="0.6"
        />
      ))}

      {/* Movement: striped bridges, a balance and two jewels. */}
      <g clipPath={`url(#${uid}-movement)`}>
        <rect
          x="242"
          y="470"
          width="316"
          height="62"
          fill={`url(#${uid}-stripes)`}
          opacity="0.85"
        />
        <circle
          cx="486"
          cy="501"
          r="26"
          fill="none"
          stroke="var(--metal-gold-light)"
          strokeWidth="4"
          strokeOpacity="0.85"
        />
        <path
          d={spiral(486, 501, 4, 22, 3)}
          fill="none"
          stroke="var(--metal-gold-light)"
          strokeWidth="0.9"
          opacity="0.9"
        />
        <circle cx="330" cy="501" r="9" fill="var(--plate-ruby)" stroke="var(--gold)" strokeWidth="2" />
        <circle cx="566" cy="501" r="7" fill="var(--plate-ruby)" stroke="var(--gold)" strokeWidth="2" />
        <circle cx="268" cy="492" r="4" fill="var(--plate-blued)" />
        <circle cx="268" cy="512" r="4" fill="var(--plate-blued)" />
      </g>

      {/* Gasket, caseback and its exhibition window. */}
      <rect x="238" y="456" width="324" height="3" fill="var(--plate-blued)" opacity="0.65" />
      <path
        d="M 186 594 L 614 594 Q 610 620 594 620 L 206 620 Q 190 620 186 594 Z"
        fill={`url(#${uid}-metal)`}
        stroke={metal.edge}
        strokeWidth="1.1"
      />
      <rect
        x="330"
        y="597"
        width="140"
        height="12"
        rx="6"
        fill="var(--plate-bg)"
        stroke="var(--gold)"
        strokeOpacity="0.5"
        strokeWidth="0.8"
      />
      <path
        d="M 348 602 Q 400 593 452 602"
        fill="none"
        stroke="var(--gold)"
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />

      {/* Crown. */}
      <rect x="644" y="474" width="18" height="46" fill={`url(#${uid}-metal)`} stroke={metal.edge} />
      <rect
        x="660"
        y="462"
        width="44"
        height="70"
        rx="9"
        fill={`url(#${uid}-metal)`}
        stroke={metal.edge}
        strokeWidth="1.1"
      />
      {Array.from({ length: 6 }).map((_, index) => (
        <line
          key={index}
          x1={668 + index * 6}
          y1="469"
          x2={668 + index * 6}
          y2="526"
          stroke={metal.edge}
          strokeOpacity="0.55"
          strokeWidth="1"
        />
      ))}

      {/* Screws in the caseband. */}
      <g fill="var(--metal-steel-mid)" stroke="var(--metal-steel-edge)" strokeWidth="0.8">
        <circle cx="222" cy="576" r="6" />
        <circle cx="578" cy="576" r="6" />
      </g>
      <g stroke="var(--metal-steel-edge)" strokeWidth="1.2">
        <line x1="218" y1="572" x2="226" y2="580" />
        <line x1="574" y1="572" x2="582" y2="580" />
      </g>

      {/* Dimensions. */}
      <g stroke="var(--gold)" strokeOpacity="0.5" strokeWidth="0.9">
        <line x1="120" y1="450" x2="120" y2="620" />
        <line x1="112" y1="450" x2="128" y2="450" />
        <line x1="112" y1="620" x2="128" y2="620" />
        <line x1="150" y1="350" x2="650" y2="350" />
        <line x1="150" y1="342" x2="150" y2="358" />
        <line x1="650" y1="342" x2="650" y2="358" />
        <line x1="150" y1="358" x2="150" y2="428" strokeOpacity="0.24" />
        <line x1="650" y1="358" x2="650" y2="428" strokeOpacity="0.24" />
      </g>
      <text
        x="104"
        y="535"
        textAnchor="middle"
        transform="rotate(-90 104 535)"
        fontFamily="var(--font-family-body)"
        fontSize="9.5"
        letterSpacing="2.6"
        fill="var(--gold)"
      >
        9.8 MM
      </text>
      <text
        x="400"
        y="336"
        textAnchor="middle"
        fontFamily="var(--font-family-body)"
        fontSize="9.5"
        letterSpacing="3"
        fill="var(--gold)"
      >
        40 MM
      </text>

      <Callout x={64} y={252} label="SAPPHIRE CRYSTAL" from={[64, 264]} to={[268, 408]} />
      <Callout
        x={736}
        y={252}
        anchor="end"
        label={watch.material.toUpperCase()}
        from={[736, 264]}
        to={[574, 452]}
      />
      <Callout x={64} y={720} label="AUTOMATIC CALIBRE" from={[64, 708]} to={[300, 508]} />
      <Callout
        x={736}
        y={720}
        anchor="end"
        label="EXHIBITION CASEBACK"
        from={[736, 708]}
        to={[540, 606]}
      />
      <text
        x="64"
        y="390"
        fontFamily="var(--font-family-body)"
        fontSize="8.5"
        letterSpacing="2.6"
        fill="var(--ink-muted)"
        fillOpacity="0.7"
      >
        SECTION A—A
      </text>

      <PlateChrome watch={watch} studyLabel="CASE STUDY · 40 MM · 30 M" />
    </>
  )
}

/* -------------------------------------------------------------------------- */
/* Movement macro                                                              */
/* -------------------------------------------------------------------------- */

function DetailPlate({
  uid,
  watch,
  metal,
}: {
  uid: string
  watch: Watch
  metal: Palette
}) {
  return (
    <>
      <defs>
        <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={metal.light} />
          <stop offset="24%" stopColor={metal.mid} />
          <stop offset="52%" stopColor={metal.dark} />
          <stop offset="74%" stopColor={metal.mid} />
          <stop offset="100%" stopColor={metal.edge} />
        </linearGradient>
        <linearGradient id={`${uid}-bridge`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--metal-gold-mid)" />
          <stop offset="46%" stopColor="var(--metal-gold-dark)" />
          <stop offset="100%" stopColor="var(--metal-gold-edge)" />
        </linearGradient>
        <radialGradient id={`${uid}-ruby`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="var(--plate-ruby-light)" />
          <stop offset="58%" stopColor="var(--plate-ruby)" />
          <stop offset="100%" stopColor="var(--background)" />
        </radialGradient>
        <radialGradient id={`${uid}-steel`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="var(--metal-steel-light)" />
          <stop offset="55%" stopColor="var(--metal-steel-mid)" />
          <stop offset="100%" stopColor="var(--metal-steel-dark)" />
        </radialGradient>
        <clipPath id={`${uid}-cock-clip`}>
          <path d="M 404 -40 C 560 40 660 170 690 340 C 720 512 674 700 560 850 L 470 796 C 566 664 606 512 582 366 C 558 220 480 96 380 -30 Z" />
        </clipPath>
        <clipPath id={`${uid}-lower-clip`}>
          <path d="M -40 676 C 80 656 180 700 236 776 C 248 792 244 812 228 818 L -40 824 Z" />
        </clipPath>
      </defs>

      {/* Mainplate. */}
      <rect width="800" height="1000" fill={`url(#${uid}-perlage)`} opacity="0.9" />
      <rect width="800" height="1000" fill="transparent" stroke="var(--plate-line)" strokeOpacity="0.2" />

      {/* Lower bridge, a slab entering from the left edge. */}
      <path
        d="M -40 676 C 80 656 180 700 236 776 C 248 792 244 812 228 818 L -40 824 Z"
        fill={`url(#${uid}-bridge)`}
        stroke="var(--metal-gold-edge)"
        strokeWidth="1.2"
      />
      <g clipPath={`url(#${uid}-lower-clip)`}>
        <rect
          x="-40"
          y="630"
          width="320"
          height="220"
          fill={`url(#${uid}-stripes)`}
          opacity="0.55"
        />
      </g>
      <path
        d="M -20 688 C 80 668 172 712 226 782"
        fill="none"
        stroke="var(--metal-gold-light)"
        strokeOpacity="0.3"
        strokeWidth="0.9"
      />

      {/* Balance wheel. */}
      <g>
        <circle
          cx="296"
          cy="420"
          r="158"
          fill="none"
          stroke={metal.edge}
          strokeOpacity="0.35"
          strokeWidth="20"
        />
        <circle cx="296" cy="420" r="158" fill="none" stroke={`url(#${uid}-steel)`} strokeWidth="12" />
        <circle
          cx="296"
          cy="420"
          r="150"
          fill="none"
          stroke="var(--metal-steel-light)"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <circle
          cx="296"
          cy="420"
          r="138"
          fill="none"
          stroke="var(--gold)"
          strokeOpacity="0.4"
          strokeWidth="0.9"
        />

        {[0, 120, 240].map((angle) => (
          <line
            key={angle}
            x1="296"
            y1="420"
            x2={point(296, 420, 148, angle)[0]}
            y2={point(296, 420, 148, angle)[1]}
            stroke={`url(#${uid}-steel)`}
            strokeWidth="9"
            strokeLinecap="round"
          />
        ))}

        {Array.from({ length: 12 }).map((_, index) => (
          <g key={index} transform={`rotate(${index * 30} 296 420)`}>
            <circle
              cx="296"
              cy="278"
              r="5"
              fill="var(--metal-steel-mid)"
              stroke="var(--metal-steel-edge)"
              strokeWidth="0.7"
            />
          </g>
        ))}

        <circle cx="296" cy="420" r="118" fill="var(--plate-bg)" fillOpacity="0.55" />
        <path
          d={spiral(296, 420, 12, 112, 4.4)}
          fill="none"
          stroke="var(--metal-gold-light)"
          strokeOpacity="0.9"
          strokeWidth="2"
        />
        <line
          x1={point(296, 420, 100, 0)[0]}
          y1={point(296, 420, 100, 0)[1]}
          x2={point(296, 420, 132, 0)[0]}
          y2={point(296, 420, 132, 0)[1]}
          stroke="var(--metal-steel-light)"
          strokeWidth="2.2"
        />
        <circle cx="296" cy="420" r="28" fill="none" stroke="var(--gold)" strokeWidth="3.5" />
        <circle cx="296" cy="420" r="19" fill={`url(#${uid}-ruby)`} stroke="var(--gold)" strokeWidth="1.2" />
        <circle cx="296" cy="420" r="6" fill="var(--metal-steel-light)" />
      </g>

      {/* Balance cock, striped and cropped by the top edge. */}
      <path
        d="M 404 -40 C 560 40 660 170 690 340 C 720 512 674 700 560 850 L 470 796 C 566 664 606 512 582 366 C 558 220 480 96 380 -30 Z"
        fill={`url(#${uid}-bridge)`}
        stroke="var(--metal-gold-edge)"
        strokeWidth="1.4"
      />
      <g clipPath={`url(#${uid}-cock-clip)`}>
        <rect
          x="360"
          y="-60"
          width="400"
          height="960"
          fill={`url(#${uid}-stripes)`}
          opacity="0.55"
        />
      </g>
      <path
        d="M 404 -40 C 560 40 660 170 690 340 C 720 512 674 700 560 850"
        fill="none"
        stroke="var(--metal-gold-light)"
        strokeOpacity="0.4"
        strokeWidth="1.1"
      />

      {/* Jewels in gold chatons. */}
      {[
        [612, 300],
        [658, 470],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r="22" fill="none" stroke="var(--gold)" strokeWidth="3" />
          <circle cx={x} cy={y} r="16" fill={`url(#${uid}-ruby)`} stroke="var(--gold)" strokeWidth="1" />
          <circle cx={x} cy={y} r="5" fill="var(--metal-steel-light)" />
          {[0, 120, 240].map((angle) => (
            <circle
              key={angle}
              cx={point(x, y, 27, angle)[0]}
              cy={point(x, y, 27, angle)[1]}
              r="3.2"
              fill="var(--metal-steel-mid)"
              stroke="var(--metal-steel-edge)"
              strokeWidth="0.6"
            />
          ))}
        </g>
      ))}

      {/* Blued screws. */}
      {[
        [540, 140],
        [620, 620],
        [150, 760],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle
            cx={x}
            cy={y}
            r="12"
            fill="var(--plate-blued)"
            stroke="var(--plate-blued-light)"
            strokeWidth="1"
          />
          <line
            x1={x - 7}
            y1={y - 3}
            x2={x + 7}
            y2={y + 3}
            stroke="var(--plate-blued-light)"
            strokeWidth="1.4"
          />
        </g>
      ))}

      {/* Exposed gear. */}
      <g>
        <circle
          cx="646"
          cy="700"
          r="100"
          fill={`url(#${uid}-steel)`}
          stroke="var(--metal-steel-edge)"
          strokeWidth="1.2"
        />
        {Array.from({ length: 32 }).map((_, index) => (
          <rect
            key={index}
            x="642"
            y="580"
            width="9"
            height="22"
            rx="2"
            fill="var(--metal-steel-mid)"
            stroke="var(--metal-steel-edge)"
            strokeWidth="0.6"
            transform={`rotate(${index * (360 / 32)} 646 700)`}
          />
        ))}
        <circle cx="646" cy="700" r="92" fill="var(--plate-bg)" fillOpacity="0.5" />
        {Array.from({ length: 5 }).map((_, index) => (
          <line
            key={index}
            x1="646"
            y1="700"
            x2={point(646, 700, 84, index * 72)[0]}
            y2={point(646, 700, 84, index * 72)[1]}
            stroke="var(--metal-steel-mid)"
            strokeWidth="9"
            strokeLinecap="round"
          />
        ))}
        <circle
          cx="646"
          cy="700"
          r="28"
          fill={`url(#${uid}-steel)`}
          stroke="var(--metal-steel-edge)"
          strokeWidth="1.1"
        />
        <circle cx="646" cy="700" r="12" fill={`url(#${uid}-ruby)`} stroke="var(--gold)" strokeWidth="1.2" />
      </g>

      {/* Callouts. */}
      <Callout
        x={64}
        y={178}
        label="BALANCE · 28,800 A/H"
        from={[64, 190]}
        to={[168, 330]}
      />
      <Callout
        x={736}
        y={138}
        anchor="end"
        label="CÔTES DE GENÈVE"
        from={[736, 150]}
        to={[640, 214]}
      />
      <Callout
        x={64}
        y={648}
        label="CALIBRE AU-142"
        from={[64, 660]}
        to={[190, 790]}
      />

      <PlateChrome watch={watch} studyLabel="MOVEMENT · 142 COMPONENTS" />
    </>
  )
}
