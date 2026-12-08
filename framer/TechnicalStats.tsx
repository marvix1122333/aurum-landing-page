import { addPropertyControls, ControlType } from 'framer'
import { motion, useReducedMotion } from 'framer-motion'
import { formatNumber, themeControls, themeVars, useAurumStyles, useCountUp, useInView } from './kit.tsx'
import type { ThemeProps } from './kit.tsx'

type VisualKind = 'power' | 'components' | 'water' | 'accuracy'

type Stat = {
  label?: string
  value?: number
  prefix?: string
  unit?: string
  copy?: string
  visual?: VisualKind
}

type TechnicalStatsProps = ThemeProps & {
  eyebrow?: string
  title?: string
  stats?: Stat[]
  showVisuals?: boolean
}

const defaultStats: Stat[] = [
  {
    label: 'Power reserve',
    value: 72,
    unit: 'h',
    copy: 'Hours of autonomous operation on a single full wind of the mainspring.',
    visual: 'power',
  },
  {
    label: 'Components',
    value: 142,
    unit: '',
    copy: 'Individual parts hand-assembled by master watchmakers in Le Brassus.',
    visual: 'components',
  },
  {
    label: 'Water resistance',
    value: 300,
    unit: 'm',
    copy: 'Engineered for the deep, tested beyond limits.',
    visual: 'water',
  },
  {
    label: 'Accuracy',
    value: 2,
    prefix: '±',
    unit: 's',
    copy: 'Seconds per day, COSC certified chronometer precision.',
    visual: 'accuracy',
  },
]

const rise = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
}

function Gear() {
  return (
    <svg viewBox="0 0 40 40" fill="none" style={{ width: '100%', height: '100%' }}>
      <circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="1" strokeDasharray="2.6 3.3" />
      <circle cx="20" cy="20" r="6.5" stroke="currentColor" strokeWidth="1" />
      <circle cx="20" cy="20" r="1.6" fill="currentColor" />
    </svg>
  )
}

function MicroVisual({ kind }: { kind: VisualKind }) {
  if (kind === 'power') {
    return (
      <span aria-hidden="true" className="aurum-visual">
        <span className="aurum-visual__bar">
          <span className="aurum-visual__fill" />
          <span className="aurum-visual__tick" />
        </span>
      </span>
    )
  }

  if (kind === 'components') {
    return (
      <span aria-hidden="true" className="aurum-visual">
        <span className="aurum-gear aurum-gear--a">
          <Gear />
        </span>
        <span className="aurum-gear aurum-gear--b">
          <Gear />
        </span>
      </span>
    )
  }

  if (kind === 'water') {
    return (
      <span aria-hidden="true" className="aurum-visual">
        <span className="aurum-ripple" />
        <span className="aurum-ripple" />
        <span className="aurum-ripple" />
        <span className="aurum-visual__dot" />
      </span>
    )
  }

  return (
    <span aria-hidden="true" className="aurum-visual aurum-visual--accuracy">
      <span className="aurum-balance">
        <span className="aurum-balance__pin" />
      </span>
    </span>
  )
}

function StatCell({ stat, showVisual }: { stat: Stat; showVisual: boolean }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const counted = useCountUp(stat.value || 0, { delay: 0.15, active: inView })
  const kind = stat.visual || 'power'

  return (
    <motion.div ref={ref} className="aurum-stat" variants={rise}>
      <div className="aurum-stat__top">
        <p className="aurum-stat__label">{stat.label}</p>
        {showVisual && <MicroVisual kind={kind} />}
      </div>

      <p className="aurum-stat__value">
        {stat.prefix && <span aria-hidden="true">{stat.prefix}</span>}
        <span>{formatNumber(counted)}</span>
        {stat.unit && <span className="aurum-stat__unit">{stat.unit}</span>}
      </p>

      <p className="aurum-stat__copy">{stat.copy}</p>
    </motion.div>
  )
}

/**
 * Four measurements of the maison on a hairline grid. Each cell counts up when
 * it first enters view and carries a small instrument drawn entirely in CSS —
 * reserve bar, gears, ripples or a ticking balance.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function TechnicalStats(props: TechnicalStatsProps) {
  useAurumStyles()

  const {
    eyebrow = 'Technical excellence',
    title = 'Technical excellence',
    stats = defaultStats,
    showVisuals = true,
  } = props

  const reduce = useReducedMotion() ?? false

  return (
    <section
      className="aurum-root aurum-section"
      style={{ ...themeVars(props), paddingBlock: 'clamp(4.5rem, 7.5cqw, 8rem)' }}
      aria-labelledby="aurum-technical-heading"
    >
      <div
        aria-hidden="true"
        className="aurum-section__glow"
        style={{
          background:
            'radial-gradient(42% 60% at 68% 55%, color-mix(in srgb, var(--aurum-glow) 10%, transparent), transparent 72%)',
        }}
      />

      <div className="aurum-container" style={{ position: 'relative' }}>
        <p className="aurum-eyebrow" style={{ margin: 0 }}>
          {eyebrow}
        </p>
        <h2 id="aurum-technical-heading" className="aurum-sr-only">
          {title}
        </h2>

        <motion.div
          className="aurum-stats"
          style={{ marginTop: 'clamp(2.5rem, 4.5cqw, 4rem)' }}
          initial={reduce ? false : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } } }}
        >
          {stats.map((stat, index) => (
            <StatCell key={`${stat.label}-${index}`} stat={stat} showVisual={showVisuals} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

TechnicalStats.defaultProps = {
  eyebrow: 'Technical excellence',
  title: 'Technical excellence',
  stats: defaultStats,
  showVisuals: true,
}

addPropertyControls(TechnicalStats, {
  eyebrow: { type: ControlType.String, title: 'Eyebrow', defaultValue: 'Technical excellence' },
  title: { type: ControlType.String, title: 'Screen-reader title', defaultValue: 'Technical excellence' },
  stats: {
    type: ControlType.Array,
    title: 'Measurements',
    maxCount: 8,
    control: {
      type: ControlType.Object,
      controls: {
        label: { type: ControlType.String, title: 'Label', defaultValue: 'Power reserve' },
        value: { type: ControlType.Number, title: 'Value', defaultValue: 72 },
        prefix: { type: ControlType.String, title: 'Prefix', defaultValue: '' },
        unit: { type: ControlType.String, title: 'Unit', defaultValue: 'h' },
        copy: {
          type: ControlType.String,
          title: 'Copy',
          displayTextArea: true,
          defaultValue: 'Hours of autonomous operation on a single full wind of the mainspring.',
        },
        visual: {
          type: ControlType.Enum,
          title: 'Instrument',
          options: ['power', 'components', 'water', 'accuracy'],
          optionTitles: ['Reserve bar', 'Gears', 'Ripples', 'Balance'],
          defaultValue: 'power',
        },
      },
    },
    defaultValue: defaultStats,
  },
  showVisuals: { type: ControlType.Boolean, title: 'Instruments', defaultValue: true },
  ...themeControls,
})
