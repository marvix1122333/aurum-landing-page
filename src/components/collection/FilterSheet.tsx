import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { CollectionFilters } from '../../lib/collectionFilters'
import { easeHero } from '../../lib/motion'
import { FilterControls } from './FilterControls'

type FilterSheetProps = {
  open: boolean
  onClose: () => void
  filters: CollectionFilters
  update: (patch: Partial<CollectionFilters>) => void
  reset: () => void
  activeCount: number
  resultCount: number
}

/**
 * Mobile filters: a bottom sheet over a dimmed, blurred backdrop. It traps
 * focus, locks the page behind it and returns focus to the trigger on close.
 * Filters apply immediately — the footer button simply dismisses the sheet.
 */
export function FilterSheet({
  open,
  onClose,
  filters,
  update,
  reset,
  activeCount,
  resultCount,
}: FilterSheetProps) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lenis = useLenis()
  const reduceMotion = useReducedMotion()

  /* Never leave the page locked if the viewport grows past the breakpoint. */
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (desktop.matches) onClose()
    }

    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [onClose])

  useEffect(() => {
    if (!open) return

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null

    lenis?.stop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const scroller = panelRef.current?.querySelector<HTMLElement>('[data-sheet-scroll]')
    if (scroller) scroller.scrollTop = 0

    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }

      if (event.key !== 'Tab') return

      const nodes = focusables()
      if (nodes.length === 0) return
      const index = nodes.indexOf(document.activeElement as HTMLElement)
      if (event.shiftKey && (index <= 0 || index === -1)) {
        event.preventDefault()
        nodes[nodes.length - 1]?.focus()
      } else if (!event.shiftKey && (index === nodes.length - 1 || index === -1)) {
        event.preventDefault()
        nodes[0]?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      lenis?.start()
      previouslyFocused?.focus()
    }
  }, [open, onClose, lenis])

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <motion.div
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: easeHero }}
            onClick={onClose}
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="filters-heading"
            initial={reduceMotion ? false : { y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ duration: 0.42, ease: easeHero }}
            className="absolute inset-x-0 bottom-0 flex max-h-[88svh] flex-col border-t border-gold/30 bg-background-alt"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
              <div className="flex items-baseline gap-3">
                <h2
                  id="filters-heading"
                  className="font-serif text-[1.25rem] tracking-[0.06em] text-ink"
                >
                  Refine
                </h2>
                {activeCount > 0 && (
                  <span className="font-body text-[0.625rem] tracking-[0.2em] text-gold uppercase">
                    {activeCount} on
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={reset}
                  disabled={activeCount === 0}
                  className="flex min-h-11 items-center px-2 font-body text-[0.6875rem] tracking-[0.16em] text-ink-muted uppercase transition-colors duration-300 hover:text-gold disabled:opacity-40 disabled:hover:text-ink-muted"
                >
                  Clear
                </button>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close filters"
                  className="flex h-11 w-11 items-center justify-center border border-border text-ink transition-colors duration-300 hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                    <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </button>
              </div>
            </div>

            <div data-sheet-scroll className="overflow-y-auto overscroll-contain px-5 py-6">
              <FilterControls variant="sheet" filters={filters} update={update} />
            </div>

            <div className="border-t border-border px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={onClose}
                style={{ borderRadius: '1.25rem 0 1.5rem 0 / 1.25rem 0 1.75rem 0' }}
                className="flex min-h-14 w-full items-center justify-center gap-3 bg-gold px-5 font-body text-[0.6875rem] font-medium tracking-[0.22em] text-ink-on-gold uppercase transition-[color,background-color,font-weight] duration-300 hover:bg-gold-hover hover:font-bold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
              >
                Show {resultCount} {resultCount === 1 ? 'piece' : 'pieces'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
