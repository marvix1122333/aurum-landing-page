import { motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { useCountUp } from '../hooks/useCountUp'
import { fadeUp, staggerContainer, viewportOnce } from '../lib/motion'

/* A slower rule than the section entrances, so the grid draws itself in. */
const easeRule: [number, number, number, number] = [0.65, 0, 0.35, 1]

type Visual = 'power' | 'components' | 'water' | 'accuracy'

const stats: {
  label: string
  value: number
  prefix?: string
  unit: string
  copy: string
  visual: Visual
}[] = [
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

/**
 * Four measurements of the maison on a hairline grid. The columns are quiet
 * until pointed at: a raised surface and gold edge glide between them with a
 * shared layout transition, never resting on a default column. Numbers count
 * up once, and each measurement carries its own small instrument.
 */
export function TechnicalExcellence() {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState<number | null>(null)

  return (
    <section
      id="technical"
      aria-labelledby="technical-heading"
      className="relative overflow-hidden bg-background py-[clamp(4.5rem,7.5vw,8rem)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(42% 60% at 68% 55%, color-mix(in srgb, var(--glow) 10%, transparent), transparent 72%)',
        }}
      />

      <div className="container-site relative">
        <motion.p
          variants={fadeUp}
          initial={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={viewportOnce}
          className="flex items-center gap-4 font-body text-[clamp(0.6875rem,0.76vw,0.8125rem)] tracking-[0.28em] text-gold uppercase"
        >
          <span aria-hidden="true" className="block h-px w-10 bg-gold" />
          Technical excellence
        </motion.p>

        <h2 id="technical-heading" className="sr-only">
          Technical excellence
        </h2>

        <motion.div
          variants={staggerContainer}
          initial={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          onPointerLeave={() => setActive(null)}
          className="mt-[clamp(2.5rem,4.5vw,4rem)] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              onPointerEnter={(event) => {
                if (event.pointerType === 'mouse') setActive(index)
              }}
              className="relative px-[clamp(1.25rem,2.8vw,3rem)] py-[clamp(2rem,3vw,3rem)]"
            >
              {/* Shared hover surface: one element that glides between cells. */}
              {active === index && (
                <motion.span
                  layoutId="technical-highlight"
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 300, damping: 32, mass: 0.7 }
                  }
                  className="pointer-events-none absolute inset-0 bg-surface-raised"
                />
              )}
              {active === index && (
                <motion.span
                  layoutId="technical-edge"
                  aria-hidden="true"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: 'spring', stiffness: 300, damping: 32, mass: 0.7 }
                  }
                  className="pointer-events-none absolute inset-y-0 left-0 w-px bg-gold"
                />
              )}

              {/* Hairlines draw themselves in. */}
              {(index === 1 || index === 2 || index === 3) && (
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={viewportOnce}
                  transition={{ duration: 1, ease: easeRule, delay: index * 0.08 }}
                  className={`absolute inset-x-0 top-0 h-px origin-left bg-border ${
                    index === 1 ? 'sm:hidden' : 'xl:hidden'
                  }`}
                />
              )}
              {(index === 1 || index === 2 || index === 3) && (
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={viewportOnce}
                  transition={{ duration: 1, ease: easeRule, delay: 0.16 + index * 0.08 }}
                  className={`absolute inset-y-0 left-0 w-px origin-top bg-border ${
                    index === 1 || index === 3 ? 'hidden sm:block' : 'hidden xl:block'
                  }`}
                />
              )}

              <div className="relative flex items-start justify-between gap-4">
                <p className="font-body text-[0.6875rem] tracking-[0.24em] text-ink-muted uppercase">
                  {stat.label}
                </p>
                <MicroVisual kind={stat.visual} />
              </div>

              <StatValue
                value={stat.value}
                prefix={stat.prefix}
                unit={stat.unit}
              />

              <p className="relative mt-[clamp(1.5rem,2.4vw,2.25rem)] max-w-[24ch] font-body text-[clamp(0.8125rem,0.95vw,0.9375rem)] leading-relaxed text-ink-muted">
                {stat.copy}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function StatValue({
  value,
  prefix,
  unit,
}: {
  value: number
  prefix?: string
  unit: string
}) {
  const { ref, text } = useCountUp(value, { delay: 0.15 })

  return (
    <p className="relative mt-[clamp(1rem,1.8vw,1.6rem)] font-serif text-[clamp(3rem,3.6vw,4rem)] leading-none tracking-[0.03em] text-gold oldstyle-nums">
      {prefix && <span aria-hidden="true">{prefix}</span>}
      <motion.span ref={ref}>{text}</motion.span>
      {unit && (
        <span className="ml-1 font-body text-[clamp(0.75rem,0.9vw,0.9375rem)] tracking-[0.08em] text-ink-muted">
          {unit}
        </span>
      )}
    </p>
  )
}

/**
 * Small instruments that make each measurement legible at a glance: a reserve
 * bar, a pair of gears, water ripples and a ticking balance. All motion is
 * transform/opacity only and freezes under reduced-motion.
 */
function MicroVisual({ kind }: { kind: Visual }) {
  const reduceMotion = useReducedMotion()

  if (kind === 'power') {
    return (
      <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center">
        <span className="relative h-[3px] w-full bg-border">
          <motion.span
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={viewportOnce}
            transition={{ duration: 1.2, ease: easeRule, delay: 0.3 }}
            style={{ width: '72%' }}
            className="absolute inset-y-0 left-0 origin-left bg-gold"
          />
          <span className="absolute top-1/2 left-[72%] h-2 w-px -translate-y-1/2 bg-gold" />
        </span>
      </span>
    )
  }

  if (kind === 'components') {
    return (
      <span aria-hidden="true" className="relative block h-9 w-9 shrink-0">
        <motion.span
          animate={reduceMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="absolute top-0 left-0 block h-6 w-6 text-gold/70"
        >
          <Gear />
        </motion.span>
        <motion.span
          animate={reduceMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute right-0 bottom-0 block h-4 w-4 text-gold/50"
        >
          <Gear />
        </motion.span>
      </span>
    )
  }

  if (kind === 'water') {
    return (
      <span aria-hidden="true" className="relative flex h-9 w-9 shrink-0 items-center justify-center">
        {[0, 1, 2].map((ring) => (
          <motion.span
            key={ring}
            animate={
              reduceMotion ? undefined : { scale: [0.55, 1.9], opacity: [0.55, 0] }
            }
            transition={{
              duration: 3.2,
              repeat: Infinity,
              delay: ring * 1.05,
              ease: 'easeOut',
            }}
            className="absolute h-4 w-4 rounded-full border border-gold/60"
          />
        ))}
        <span className="h-2 w-2 rounded-full bg-gold/80" />
      </span>
    )
  }

  return (
    <span aria-hidden="true" className="relative flex h-9 w-9 shrink-0 items-start justify-center">
      <motion.span
        animate={reduceMotion ? undefined : { rotate: [16, 16, -16, -16] }}
        transition={{
          duration: 2.4,
          times: [0, 0.45, 0.5, 0.95],
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        style={{ transformOrigin: '50% 0%' }}
        className="relative block h-7 w-px bg-gold/70"
      >
        <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-gold" />
      </motion.span>
      <span className="absolute top-0 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full border border-gold bg-background" />
    </span>
  )
}

/** A spoked gear small enough to read as a silhouette. */
function Gear() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-full w-full">
      <circle
        cx="20"
        cy="20"
        r="13"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="2.6 3.3"
      />
      <circle cx="20" cy="20" r="6.5" stroke="currentColor" strokeWidth="1" />
      <circle cx="20" cy="20" r="1.6" fill="currentColor" />
    </svg>
  )
}
