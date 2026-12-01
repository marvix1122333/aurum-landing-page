import { motion, useReducedMotion } from 'framer-motion'
import { WatchCard } from '../ui/WatchCard'
import { watchesByPrice, type Watch } from '../../data/watches'
import { collectionStagger, viewportOnce } from '../../lib/motion'

/** The other three pieces, ordered the same way as the catalogue. */
export function RelatedPieces({ watch }: { watch: Watch }) {
  const reduceMotion = useReducedMotion()
  const related = watchesByPrice.filter((piece) => piece.slug !== watch.slug).slice(0, 3)

  return (
    <section
      aria-labelledby="related-heading"
      className="overflow-x-clip border-t border-border bg-background pt-[clamp(3.5rem,6vw,6rem)] pb-[clamp(4rem,7vw,7rem)]"
    >
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="related-heading"
            className="font-serif text-[clamp(1.75rem,2.6vw,2.75rem)] leading-none font-medium tracking-[0.05em] text-ink"
          >
            Continue the collection
          </h2>
          <p className="font-body text-[0.6875rem] tracking-[0.24em] text-ink-muted uppercase">
            Three more pieces
          </p>
        </div>

        <motion.div
          variants={collectionStagger}
          initial={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-[clamp(2rem,3.5vw,3.5rem)] grid gap-[clamp(1.25rem,2.2vw,2rem)] sm:grid-cols-2 xl:grid-cols-3"
        >
          {related.map((piece) => (
            <WatchCard
              key={piece.slug}
              watch={piece}
              number={String(related.indexOf(piece) + 1).padStart(2, '0')}
              variant="grid"
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
