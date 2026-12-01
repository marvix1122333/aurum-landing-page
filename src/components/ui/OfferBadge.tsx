import { discountPercent, isOnOffer, type Watch } from '../../data/watches'

/**
 * Small gold discount marker in the one-rounded-corner house style.
 * Renders nothing once the offer has ended.
 */
export function OfferBadge({ watch, className = '' }: { watch: Watch; className?: string }) {
  if (!isOnOffer(watch)) return null

  const percentage = discountPercent(watch)

  return (
    <span
      className={`inline-flex h-8 items-center bg-gold px-2.5 font-body text-[0.625rem] font-semibold tracking-[0.14em] text-ink-on-gold uppercase ${className}`}
      style={{ borderRadius: '0.55rem 0 0 0' }}
    >
      <span aria-hidden="true">−{percentage}%</span>
      <span className="sr-only">{percentage}% off</span>
    </span>
  )
}
