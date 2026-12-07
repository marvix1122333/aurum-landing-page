import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import type { RefObject } from 'react'
import { formatPrice, isOnOffer, type Watch } from '../../data/watches'
import { easeOut } from '../../lib/motion'

type StickyEnquiryBarProps = {
  watch: Watch
  /** The in-page CTA row; the bar appears once it has scrolled away. */
  anchorRef: RefObject<HTMLElement | null>
  onEnquire: () => void
}

/**
 * Mobile-only price and enquiry bar. It waits until the main CTA has left the
 * top of the viewport, then slides up with the safe-area inset respected.
 */
export function StickyEnquiryBar({ watch, anchorRef, onEnquire }: StickyEnquiryBarProps) {
  const [visible, setVisible] = useState(false)
  const reduceMotion = useReducedMotion()
  const onOffer = isOnOffer(watch)

  useEffect(() => {
    const node = anchorRef.current
    if (!node) return

    let frame = 0
    const update = () => {
      frame = 0
      setVisible(node.getBoundingClientRect().bottom < 0)
    }
    const schedule = () => {
      if (frame) return
      frame = window.requestAnimationFrame(update)
    }

    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [anchorRef])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="region"
          aria-label="Quick enquiry"
          initial={reduceMotion ? false : { y: '100%' }}
          animate={{ y: 0 }}
          exit={reduceMotion ? undefined : { y: '100%' }}
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: easeOut }}
          style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-gold/25 bg-background/95 backdrop-blur-md lg:hidden"
        >
          <div className="container-site flex items-center justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="truncate font-body text-[0.5625rem] tracking-[0.2em] text-ink-muted uppercase">
                {watch.ref} · {watch.material}
              </p>
              <p className="mt-1 flex flex-wrap items-baseline gap-2">
                <span className="font-serif text-[1.35rem] leading-none text-gold oldstyle-nums">
                  {formatPrice(watch.price)}
                </span>
                {onOffer && watch.originalPrice && (
                  <s className="font-body text-[0.6875rem] text-ink-muted/60">
                    {formatPrice(watch.originalPrice)}
                  </s>
                )}
              </p>
            </div>

            <button
              type="button"
              onClick={onEnquire}
              className="flex h-12 shrink-0 items-center justify-center gap-2 bg-gold px-5 font-body text-[0.625rem] font-medium tracking-[0.18em] text-ink-on-gold uppercase transition-[color,background-color,font-weight] duration-300 hover:bg-gold-hover hover:font-bold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
              style={{ borderRadius: '1.25rem 0 1.5rem 0 / 1.25rem 0 1.75rem 0' }}
            >
              Enquire
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5">
                <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
