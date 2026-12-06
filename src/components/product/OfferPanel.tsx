import { motion, useReducedMotion } from 'framer-motion'
import {
  discountPercent,
  formatOfferEnd,
  formatPrice,
  isOnOffer,
  type Watch,
} from '../../data/watches'

/** One reference time per page load, so the countdown does not drift mid-render. */
const OFFER_REFERENCE = Date.now()

/**
 * The private offer, kept quiet: a hairline frame, one gold eyebrow, the
 * original price struck through, the client price in Cormorant and a thin rule
 * that shows how much of the offer window remains. Renders nothing when the
 * piece is not on offer.
 */
export function OfferPanel({ watch }: { watch: Watch }) {
  const reduceMotion = useReducedMotion()
  if (!isOnOffer(watch) || !watch.originalPrice) return null

  const saving = watch.originalPrice - watch.price
  const percent = discountPercent(watch)
  const endsAt = watch.saleEndsAt ? new Date(`${watch.saleEndsAt}T23:59:59`) : null
  const daysLeft = endsAt
    ? Math.max(0, Math.ceil((endsAt.getTime() - OFFER_REFERENCE) / 86_400_000))
    : 30
  const progress = Math.min(1, Math.max(0.06, daysLeft / 60))

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative mt-[clamp(1.25rem,2vw,1.75rem)] overflow-hidden border border-gold/30 bg-gold/[0.035] p-[clamp(1.15rem,2.1vw,1.65rem)]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(90% 120% at 100% 0%, color-mix(in srgb, var(--gold) 7%, transparent), transparent 62%)',
        }}
      />

      <div className="relative">
        <p className="flex items-center gap-3 font-body text-[0.625rem] tracking-[0.26em] text-gold uppercase">
          <span aria-hidden="true" className="h-px w-6 bg-gold" />
          Private offer
        </p>

        <div className="mt-[clamp(0.9rem,1.5vw,1.25rem)] flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
          <div>
            <s className="font-body text-[0.8125rem] tracking-[0.08em] text-ink-muted/60">
              {formatPrice(watch.originalPrice)}
            </s>
            <p className="mt-1 font-serif text-[clamp(2rem,3.2vw,2.85rem)] leading-none tracking-[0.04em] text-gold oldstyle-nums">
              {formatPrice(watch.price)}
            </p>
          </div>
          <p className="text-right font-body text-[0.6875rem] leading-relaxed tracking-[0.06em] text-ink-muted">
            You save <span className="text-ink">{formatPrice(saving)}</span>{' '}
            <span className="text-gold">(−{percent}%)</span>
          </p>
        </div>

        <div className="mt-[clamp(1rem,1.8vw,1.4rem)]">
          <div className="h-px w-full overflow-hidden bg-border" aria-hidden="true">
            <motion.span
              initial={reduceMotion ? false : { scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              style={{ width: `${progress * 100}%` }}
              className="block h-px origin-left bg-gold"
            />
          </div>
          <p className="mt-3 flex flex-wrap items-center justify-between gap-2 font-body text-[0.625rem] tracking-[0.18em] text-ink-muted uppercase">
            {watch.saleEndsAt ? (
              <span>Offer ends {formatOfferEnd(watch.saleEndsAt)}</span>
            ) : (
              <span>Limited private allocation</span>
            )}
            <span className="text-gold/80">{daysLeft} days left</span>
          </p>
        </div>
      </div>
    </motion.div>
  )
}
