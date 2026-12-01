import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, staggerContainer } from '../lib/motion'

const stats = [
  {
    label: 'Power reserve',
    value: '72',
    unit: 'h',
    copy: 'Hours of autonomous operation on a single full wind of the mainspring.',
  },
  {
    label: 'Components',
    value: '142',
    unit: '',
    copy: 'Individual parts hand-assembled by master watchmakers in Le Brassus.',
  },
  {
    label: 'Water resistance',
    value: '300',
    unit: 'm',
    copy: 'Engineered for the deep, tested beyond limits.',
  },
  {
    label: 'Accuracy',
    value: '±2',
    unit: 's',
    copy: 'Seconds per day, COSC certified chronometer precision.',
  },
]

/**
 * Four measurements of the maison, set on a hairline grid. The water
 * resistance cell is raised and edged in gold, as in the design.
 */
export function TechnicalExcellence() {
  const reduceMotion = useReducedMotion()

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
        <motion.div
          variants={staggerContainer}
          initial={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          className="flex items-center gap-4 font-body text-[clamp(0.6875rem,0.76vw,0.8125rem)] tracking-[0.28em] text-gold uppercase"
        >
          <span aria-hidden="true" className="block h-px w-10 bg-gold" />
          Technical excellence
        </motion.div>

        <h2 id="technical-heading" className="sr-only">
          Technical excellence
        </h2>

        <motion.div
          variants={staggerContainer}
          initial={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="mt-[clamp(2.5rem,4.5vw,4rem)] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              variants={fadeUp}
              className={`relative px-[clamp(1.25rem,2.8vw,3rem)] py-[clamp(2rem,3vw,3rem)] ${
                index > 0 ? 'border-t border-border sm:border-t-0 sm:border-l' : ''
              } ${index === 2 ? 'bg-surface-raised' : ''}`}
            >
              {index === 2 && (
                <span aria-hidden="true" className="absolute inset-y-0 left-0 w-px bg-gold" />
              )}

              <p className="font-body text-[0.6875rem] tracking-[0.24em] text-ink-muted uppercase">
                {stat.label}
              </p>

              <p className="mt-[clamp(1rem,1.8vw,1.6rem)] font-serif text-[clamp(3rem,3.6vw,4rem)] leading-none tracking-[0.03em] text-gold oldstyle-nums">
                {stat.value}
                {stat.unit && (
                  <span className="ml-1 font-body text-[clamp(0.75rem,0.9vw,0.9375rem)] tracking-[0.08em] text-ink-muted">
                    {stat.unit}
                  </span>
                )}
              </p>

              <p className="mt-[clamp(1.5rem,2.4vw,2.25rem)] max-w-[24ch] font-body text-[clamp(0.8125rem,0.95vw,0.9375rem)] leading-relaxed text-ink-muted">
                {stat.copy}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
