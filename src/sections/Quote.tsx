import { motion, useReducedMotion } from 'framer-motion'
import { fadeUpSoft, lineGrow, staggerContainer } from '../lib/motion'

/** The master watchmaker's quote, set wide and quiet. */
export function Quote() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      id="heritage"
      aria-labelledby="quote-heading"
      className="border-t border-border bg-background py-[clamp(5rem,8vw,9rem)]"
    >
      <div className="container-site">
        <motion.div
          variants={staggerContainer}
          initial={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto flex max-w-[72rem] flex-col items-center text-center"
        >
          <motion.span
            aria-hidden="true"
            variants={fadeUpSoft}
            className="block font-serif text-[clamp(5rem,9vw,9rem)] leading-[0.45] text-border select-none"
          >
            “
          </motion.span>

          <h2 id="quote-heading" className="sr-only">
            A word from the atelier
          </h2>

          <blockquote className="mt-[clamp(1.5rem,3vw,3rem)]">
            <motion.p
              variants={fadeUpSoft}
              className="text-balance font-serif text-[clamp(1.6rem,2.9vw,3rem)] leading-[1.5] font-normal text-ink-muted"
            >
              Time is the only true luxury. AURUM simply makes it visible — in the most
              extraordinary way.
            </motion.p>

            <motion.footer
              variants={fadeUpSoft}
              className="mt-[clamp(2rem,3.5vw,3.5rem)] flex flex-wrap items-center justify-center gap-4 font-body text-[clamp(0.625rem,0.7vw,0.75rem)] tracking-[0.26em] text-gold uppercase"
            >
              <motion.span
                aria-hidden="true"
                variants={lineGrow}
                className="block h-px w-10 origin-right bg-gold"
              />
              <cite className="not-italic">Jean-Pierre Favre · Master watchmaker</cite>
              <motion.span
                aria-hidden="true"
                variants={lineGrow}
                className="block h-px w-10 origin-left bg-gold"
              />
            </motion.footer>
          </blockquote>
        </motion.div>
      </div>
    </section>
  )
}
