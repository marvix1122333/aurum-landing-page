import { motion } from 'framer-motion'
import { Link } from 'react-router'
import { formatPrice, isOnOffer, type Watch } from '../../data/watches'
import { fadeUp } from '../../lib/motion'
import { OfferBadge } from './OfferBadge'

/**
 * Card for the collection grid: a full-bleed photograph, the brand, the
 * piece's name, reference and price, then a quiet outlined CTA that fills gold
 * when the card is hovered.
 *
 * `compact` shortens the photograph and the copy block for the home page, so
 * the six-up grid scans at a glance; the catalogue uses the taller card.
 *
 * The name is the stretched link, so the photograph and the text open the
 * product page. The CTA is a sibling link with a higher z-index.
 */
export function CatalogueCard({
  watch,
  compact = false,
}: {
  watch: Watch
  compact?: boolean
}) {
  const onOffer = isOnOffer(watch)

  return (
    <motion.article
      variants={fadeUp}
      data-card
      className="group relative flex h-full flex-col border border-border bg-background-alt transition-[transform,border-color] duration-500 ease-out hover:-translate-y-1.5 hover:border-gold/70 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-gold motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div
        className={`relative overflow-hidden bg-surface-card ${
          compact ? 'aspect-square' : 'aspect-[4/5]'
        }`}
      >
        <img
          src={watch.image}
          alt={`${watch.name} in ${watch.material} with a ${watch.dialColor.toLowerCase()} dial`}
          width={1200}
          height={1500}
          loading="lazy"
          draggable={false}
          className="h-full w-full object-cover object-center transition-transform duration-[700ms] ease-out group-hover:scale-[1.05] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/45 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <OfferBadge watch={watch} className="absolute top-4 left-4 z-10" />
      </div>

      <div
        className={`flex flex-1 flex-col ${
          compact
            ? 'px-[clamp(1.25rem,2.2vw,2rem)] pt-[clamp(1rem,1.8vw,1.5rem)] pb-[clamp(1.25rem,2vw,1.75rem)]'
            : 'px-[clamp(1.5rem,3.76vw,4.0625rem)] pt-[clamp(1.25rem,2.4vw,2.5rem)] pb-[clamp(1.5rem,2.8vw,2.75rem)]'
        }`}
      >
        <p className="font-body text-[0.625rem] tracking-[0.26em] text-gold uppercase">
          {watch.brand}
        </p>

        <h3
          className={`mt-2 font-serif leading-[1.1] font-medium tracking-[0.08em] text-ink ${
            compact
              ? 'text-[clamp(1.25rem,1.45vw,1.5rem)]'
              : 'text-[clamp(1.5rem,1.75vw,1.875rem)]'
          }`}
        >
          <Link
            to={`/watch/${watch.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {watch.name}
          </Link>
        </h3>

        <p
          className={`font-body tracking-[0.24em] text-ink-muted uppercase ${
            compact ? 'mt-2 text-[0.625rem]' : 'mt-[clamp(0.5rem,0.9vw,0.875rem)] text-[clamp(0.6875rem,0.72vw,0.75rem)]'
          }`}
        >
          REF. {watch.ref}
        </p>
        <p className="mt-1 font-body text-[clamp(0.625rem,0.66vw,0.6875rem)] tracking-[0.18em] text-ink-muted/80 uppercase">
          {watch.material}
        </p>

        <p
          className={`flex flex-wrap items-baseline gap-x-3 gap-y-1 font-serif leading-none tracking-[0.05em] oldstyle-nums ${
            compact ? 'mt-3' : 'mt-[clamp(1rem,1.6vw,1.5rem)]'
          }`}
        >
          <span
            className={`text-gold ${
              compact
                ? 'text-[clamp(1.25rem,1.45vw,1.5rem)]'
                : 'text-[clamp(1.375rem,1.75vw,1.875rem)]'
            }`}
          >
            {formatPrice(watch.price)}
          </span>
          {onOffer && watch.originalPrice && (
            <s className="font-body text-[clamp(0.6875rem,0.8vw,0.8125rem)] tracking-[0.08em] text-ink-muted/65">
              {formatPrice(watch.originalPrice)}
            </s>
          )}
        </p>

        <div className={compact ? 'mt-auto pt-4' : 'mt-auto pt-[clamp(1.5rem,2.6vw,2.25rem)]'}>
          <Link
            to={`/watch/${watch.slug}`}
            className={`relative z-10 flex items-center justify-center gap-3 border border-gold/55 font-body tracking-[0.24em] text-gold uppercase transition-[color,background-color,border-color,font-weight] duration-300 group-hover:border-gold group-hover:bg-gold group-hover:font-bold group-hover:text-ink-on-gold group-focus-within:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none ${
              compact
                ? 'h-12 text-[0.625rem]'
                : 'h-[clamp(3rem,3.7vw,4rem)] text-[clamp(0.6875rem,0.76vw,0.8125rem)]'
            }`}
          >
            View piece
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              className="h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1"
            >
              <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
