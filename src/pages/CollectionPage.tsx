import { motion, useReducedMotion } from 'framer-motion'
import { WatchCard } from '../components/ui/WatchCard'
import { watchesByPrice } from '../data/watches'
import { collectionStagger, eyebrowText, lineGrow, viewportOnce } from '../lib/motion'

/** All pieces, highest price first. */
export function CollectionPage() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      aria-labelledby="collection-page-heading"
      className="bg-background pt-[clamp(3.5rem,5vw,6rem)] pb-[clamp(4.5rem,7vw,7.5rem)]"
    >
      <div className="container-site">
        <motion.div
          initial={reduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          variants={collectionStagger}
          className="flex items-center"
        >
          <motion.span
            aria-hidden="true"
            variants={lineGrow}
            className="h-px w-[clamp(2rem,2.72vw,2.94rem)] origin-left bg-gold"
          />
          <motion.h1
            id="collection-page-heading"
            variants={eyebrowText}
            className="ml-[clamp(1rem,1.45vw,1.55rem)] font-body text-[clamp(0.8125rem,0.93vw,1rem)] tracking-[0.12em] text-gold uppercase"
          >
            Collection
          </motion.h1>
          <motion.span
            variants={eyebrowText}
            className="ml-[clamp(0.75rem,1.16vw,1.25rem)] font-body text-[clamp(0.75rem,0.81vw,0.875rem)] text-ink-muted"
          >
            Four pieces
          </motion.span>
        </motion.div>

        <motion.p
          initial={reduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          variants={eyebrowText}
          className="mt-[clamp(1.5rem,2.4vw,2.5rem)] max-w-[46ch] font-body text-[clamp(0.9375rem,1.05vw,1.0625rem)] leading-relaxed text-ink-muted"
        >
          Four references, made in small numbers and hand-finished in the Vallée de Joux.
          Every piece is assembled, regulated and cased by a single watchmaker.
        </motion.p>

        <motion.div
          initial={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={viewportOnce}
          variants={collectionStagger}
          className="mt-[clamp(2.5rem,4vw,4.5rem)] grid gap-[clamp(1.25rem,2.4vw,2.5rem)] sm:grid-cols-2 xl:grid-cols-4"
        >
          {watchesByPrice.map((watch, index) => (
            <WatchCard
              key={watch.slug}
              watch={watch}
              number={String(index + 1).padStart(2, '0')}
              variant="grid"
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
