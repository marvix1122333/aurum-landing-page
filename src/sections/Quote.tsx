import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { MotionValue } from 'framer-motion'
import { useRef } from 'react'
import { easeOut, lineGrow, viewportOnce } from '../lib/motion'

const quote =
  'Time is the only true luxury. AURUM simply makes it visible — in the most extraordinary way.'
const words = quote.split(' ')

/**
 * The master watchmaker's quote. As the paragraph crosses the viewport each
 * word lifts from 20% to full opacity in reading order, so the sentence is
 * written by the scroll. The glyph slides in, and the attribution rules draw
 * outward from the name.
 */
export function Quote() {
  const reduceMotion = useReducedMotion()
  const paragraphRef = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({
    target: paragraphRef,
    offset: ['start 0.92', 'end 0.42'],
  })

  return (
    <section
      id="heritage"
      aria-labelledby="quote-heading"
      className="relative overflow-hidden border-t border-border bg-background py-[clamp(5rem,8vw,9rem)]"
    >
      <div className="container-site">
        <div className="mx-auto flex max-w-[66rem] flex-col items-center text-center">
          <motion.span
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, x: -56 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={viewportOnce}
            transition={{ duration: 0.9, ease: easeOut }}
            className="block font-serif text-[clamp(5rem,9vw,9rem)] leading-[0.45] text-border select-none"
          >
            “
          </motion.span>

          <h2 id="quote-heading" className="sr-only">
            A word from the atelier
          </h2>

          <blockquote className="mt-[clamp(1.5rem,3vw,3rem)]">
            <p className="sr-only">{quote}</p>

            <p
              ref={paragraphRef}
              aria-hidden="true"
              className="text-balance font-serif text-[clamp(1.6rem,2.9vw,3rem)] leading-[1.5] font-normal text-ink italic"
            >
              {words.map((word, index) => (
                <QuoteWord
                  key={`${word}-${index}`}
                  word={word}
                  index={index}
                  total={words.length}
                  progress={scrollYProgress}
                  reduced={Boolean(reduceMotion)}
                />
              ))}
            </p>

            <footer className="mt-[clamp(2rem,3.5vw,3.5rem)] flex flex-col items-center justify-center gap-3 font-body text-[0.5625rem] tracking-[0.18em] text-gold uppercase sm:flex-row sm:gap-4 sm:text-[clamp(0.625rem,0.7vw,0.75rem)] sm:tracking-[0.26em]">
              <motion.span
                aria-hidden="true"
                variants={lineGrow}
                initial={reduceMotion ? 'visible' : 'hidden'}
                whileInView="visible"
                viewport={viewportOnce}
                className="block h-px w-8 origin-right bg-gold sm:w-10"
              />
              <cite className="not-italic whitespace-nowrap">
                Jean-Pierre Favre · Master watchmaker
              </cite>
              <motion.span
                aria-hidden="true"
                variants={lineGrow}
                initial={reduceMotion ? 'visible' : 'hidden'}
                whileInView="visible"
                viewport={viewportOnce}
                className="block h-px w-8 origin-left bg-gold sm:w-10"
              />
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}

/** One word of the quote, mapped to its own slice of the scroll progress. */
function QuoteWord({
  word,
  index,
  total,
  progress,
  reduced,
}: {
  word: string
  index: number
  total: number
  progress: MotionValue<number>
  reduced: boolean
}) {
  const start = total > 1 ? 0.05 + (index / (total - 1)) * 0.72 : 0.05
  const end = Math.min(start + 0.22, 1)
  const opacity = useTransform(progress, [start, end], [0.2, 1])

  return (
    <motion.span style={reduced ? undefined : { opacity }} className="inline">
      {word}
      {index < total - 1 ? ' ' : ''}
    </motion.span>
  )
}
