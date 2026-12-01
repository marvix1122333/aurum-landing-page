import { motion } from 'framer-motion'
import type { PointerEvent as ReactPointerEvent } from 'react'
import { Link } from 'react-router'
import { formatPrice, isOnOffer, type Watch } from '../../data/watches'
import { collectionCard, collectionPhoto, fadeUp } from '../../lib/motion'
import { OfferBadge } from './OfferBadge'

type WatchCardProps = {
  watch: Watch
  /** Position in the row, e.g. "01" — numbers follow display order. */
  number: string
  /** True while a different card in the row is hovered. */
  dimmed?: boolean
  onHoverChange?: (hovering: boolean) => void
  /** `row` is the fixed-width drag card; `grid` fills its grid column. */
  variant?: 'row' | 'grid'
}

/**
 * One piece in the catalogue: ghost number, photograph, name, reference and
 * price. Hovering lifts the card, turns its border gold, zooms the photograph
 * and draws a gold rule under the price.
 *
 * The title is a stretched link — its `::after` covers the whole card — so the
 * entire card opens the product page while staying a single tab stop.
 */
export function WatchCard({
  watch,
  number,
  dimmed = false,
  onHoverChange,
  variant = 'row',
}: WatchCardProps) {
  function handlePointerEnter(event: ReactPointerEvent<HTMLElement>) {
    // Touch taps also fire pointerenter; only a real cursor should dim the row.
    if (event.pointerType === 'mouse') onHoverChange?.(true)
  }

  return (
    <motion.article
      data-card
      variants={variant === 'grid' ? fadeUp : collectionCard}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={() => onHoverChange?.(false)}
      className={`group has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-gold ${
        variant === 'row'
          ? 'w-[78vw] shrink-0 md:w-[clamp(17rem,24.3vw,26.25rem)]'
          : 'h-full w-full'
      }`}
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
            {number}
          </span>
        </div>

        <motion.div
          variants={collectionPhoto}
          className="relative aspect-[5/4] overflow-hidden bg-surface-card"
        >
          <img
            src={watch.image}
            alt={`${watch.name} in ${watch.material} with a ${watch.dialColor.toLowerCase()} dial`}
            width={1200}
            height={1500}
            loading="lazy"
            draggable={false}
            className="h-full w-full object-cover object-center transition-transform duration-[600ms] ease-out group-hover:scale-[1.06] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <OfferBadge watch={watch} className="absolute top-4 left-4 z-10" />
        </motion.div>

        <div className="px-[clamp(1.5rem,3.76vw,4.0625rem)] pt-[clamp(1.25rem,1.97vw,2.125rem)] pb-[clamp(2rem,3.42vw,3.6875rem)]">
          <h3 className="font-serif text-[clamp(1.5rem,2vw,2.16rem)] leading-[1.1] font-medium tracking-[0.1em] text-ink">
            <Link
              to={`/watch/${watch.slug}`}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {watch.name}
            </Link>
          </h3>
          <p className="mt-[clamp(0.75rem,1.22vw,1.3125rem)] font-body text-[clamp(0.6875rem,0.76vw,0.8125rem)] leading-relaxed tracking-[0.2em] text-ink-muted uppercase">
            REF. {watch.ref}
          </p>
          <p className="mt-1 font-body text-[clamp(0.625rem,0.7vw,0.75rem)] tracking-[0.16em] text-ink-muted/80 uppercase">
            {watch.material}
          </p>
          <p className="mt-[clamp(1rem,1.77vw,1.9rem)] flex flex-wrap items-baseline gap-x-3 gap-y-1 font-serif text-[clamp(1.375rem,2.1vw,2.27rem)] leading-none tracking-[0.06em] oldstyle-nums">
            <span className="relative inline-block text-gold">
              {formatPrice(watch.price)}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
            </span>
            {isOnOffer(watch) && watch.originalPrice && (
              <s className="font-body text-[clamp(0.6875rem,0.8vw,0.8125rem)] tracking-[0.08em] text-ink-muted/60">
                {formatPrice(watch.originalPrice)}
              </s>
            )}
          </p>
        </div>
      </div>
    </motion.article>
  )
}
