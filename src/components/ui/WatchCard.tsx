import { motion } from 'framer-motion'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { collectionCard, collectionPhoto } from '../../lib/motion'

export type Watch = {
  number: string
  name: string
  reference: string
  material: string
  price: string
  image: string
  alt: string
}

type WatchCardProps = {
  watch: Watch
  /** True while a different card in the row is hovered. */
  dimmed: boolean
  onHoverChange: (hovering: boolean) => void
}

/**
 * One piece in the collection row: ghost number, photograph, name, reference
 * and price. Hovering lifts the card, turns its border gold, zooms the
 * photograph and draws a gold rule under the price.
 */
export function WatchCard({ watch, dimmed, onHoverChange }: WatchCardProps) {
  function handlePointerEnter(event: ReactPointerEvent<HTMLElement>) {
    // Touch taps also fire pointerenter; only a real cursor should dim the row.
    if (event.pointerType === 'mouse') onHoverChange(true)
  }

  return (
    <motion.article
      data-card
      tabIndex={0}
      variants={collectionCard}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={() => onHoverChange(false)}
      className="group w-[78vw] shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:w-[clamp(17rem,24.3vw,26.25rem)]"
    >
      <div
        className={`relative h-full border border-border bg-background-alt transition-[transform,border-color,opacity] duration-500 ease-out group-hover:-translate-y-2 group-hover:border-gold motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 ${
          dimmed ? 'opacity-60' : 'opacity-100'
        }`}
      >
        <div className="relative flex h-[clamp(6rem,8.74vw,9.44rem)] items-start px-[clamp(1.5rem,3.76vw,4.0625rem)] pt-[clamp(0.9rem,1.5vw,1.625rem)]">
          <span
            aria-hidden="true"
            className="font-heading text-[clamp(3.25rem,5.1vw,5.5rem)] leading-none font-bold text-border transition-colors duration-500 group-hover:text-gold/20 motion-reduce:transition-none"
          >
            {watch.number}
          </span>
        </div>

        <motion.div
          variants={collectionPhoto}
          className="relative aspect-[3/2] overflow-hidden bg-surface-card"
        >
          <img
            src={watch.image}
            alt={watch.alt}
            width={840}
            height={560}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
        </motion.div>

        <div className="px-[clamp(1.5rem,3.76vw,4.0625rem)] pt-[clamp(1.25rem,1.97vw,2.125rem)] pb-[clamp(2rem,3.42vw,3.6875rem)]">
          <h3 className="font-serif text-[clamp(1.5rem,2vw,2.16rem)] leading-[1.1] font-medium tracking-[0.1em] text-ink">
            {watch.name}
          </h3>
          <p className="mt-[clamp(0.75rem,1.22vw,1.3125rem)] font-body text-[clamp(0.6875rem,0.76vw,0.8125rem)] tracking-[0.26em] whitespace-nowrap text-ink-muted uppercase">
            {watch.reference} · {watch.material}
          </p>
          <p className="mt-[clamp(1rem,1.77vw,1.9rem)] font-serif text-[clamp(1.375rem,2.1vw,2.27rem)] leading-none tracking-[0.06em] text-gold oldstyle-nums">
            <span className="relative inline-block">
              {watch.price}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
            </span>
          </p>
        </div>
      </div>
    </motion.article>
  )
}
