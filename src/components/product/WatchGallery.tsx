import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import type { Watch } from '../../data/watches'
import { easeOut } from '../../lib/motion'
import { OfferBadge } from '../ui/OfferBadge'
import { ImageLightbox } from './ImageLightbox'
import { WatchViewMedia } from './WatchViewMedia'

const MAIN_SIZES = '(min-width: 1024px) 88vw, 94vw'
const ZOOM_SIZES = '(min-width: 1024px) 100vw, 94vw'

/**
 * Product photography. Desktop shows a large frame with a vertical thumbnail
 * rail, a crossfade between views and a cursor-following zoom. Touch devices
 * get a swipe carousel with dots. Clicking the photograph opens the full-screen
 * viewer.
 */
export function WatchGallery({ watch }: { watch: Watch }) {
  const views = watch.views
  const [active, setActive] = useState(0)
  const [zoomed, setZoomed] = useState(false)
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const zoomLayerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const lastTrigger = useRef<HTMLElement | null>(null)
  const reduceMotion = useReducedMotion()

  function openLightbox(index: number, trigger: HTMLElement) {
    lastTrigger.current = trigger
    setActive(index)
    setLightboxOpen(true)
  }

  const closeLightbox = useCallback(() => {
    setLightboxOpen(false)
    window.setTimeout(() => lastTrigger.current?.focus(), 0)
  }, [])

  function handlePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100
    if (zoomLayerRef.current) {
      zoomLayerRef.current.style.transformOrigin = `${x}% ${y}%`
    }
  }

  function handleTrackScroll(event: React.UIEvent<HTMLDivElement>) {
    const node = event.currentTarget
    if (node.clientWidth === 0) return
    const index = Math.round(node.scrollLeft / node.clientWidth)
    if (index >= 0 && index < views.length) setActive(index)
  }

  function scrollToView(index: number) {
    const node = trackRef.current
    if (!node) return
    node.scrollTo({
      left: index * node.clientWidth,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
    setActive(index)
  }

  return (
    <div>
      {/* Desktop: rail + large frame. */}
      <div className="hidden gap-5 lg:grid lg:grid-cols-[5.5rem_minmax(0,1fr)]">
        <div
          role="group"
          aria-label={`Views of the ${watch.name}`}
          className="flex flex-col gap-3"
        >
          {views.map((view, index) => (
            <button
              key={view.label}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={active === index}
              className={`group relative block border text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                active === index ? 'border-gold' : 'border-border hover:border-gold/50'
              }`}
            >
              <div
                className={`transition-opacity duration-300 motion-reduce:transition-none ${
                  active === index ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
                }`}
              >
                <WatchViewMedia
                  watch={watch}
                  view={view}
                  sizes="88px"
                  decorative
                  className="aspect-[4/5] w-full"
                />
              </div>
              <span
                className={`block border-t py-1.5 text-center font-body text-[0.5625rem] tracking-[0.18em] uppercase transition-colors ${
                  active === index
                    ? 'border-gold/40 text-gold'
                    : 'border-border text-ink-muted'
                }`}
              >
                {view.label}
              </span>
            </button>
          ))}
        </div>

        <div className="relative self-start border border-border bg-surface-card">
          <button
            type="button"
            onClick={(event) => openLightbox(active, event.currentTarget)}
            onPointerEnter={(event) => {
              if (event.pointerType === 'mouse' && !reduceMotion) setZoomed(true)
            }}
            onPointerLeave={() => setZoomed(false)}
            onPointerMove={handlePointerMove}
            aria-label={`Enlarge the ${views[active].label.toLowerCase()} ${
              views[active].study ? 'technical study' : 'photograph'
            } of the ${watch.name}`}
            className="group block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={`${active}-${views[active].src}`}
                  initial={reduceMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0 : 0.45, ease: easeOut }}
                  className="absolute inset-0"
                >
                  <div
                    ref={zoomLayerRef}
                    style={{ transformOrigin: '50% 50%' }}
                    className={`h-full w-full transition-transform duration-500 ease-out motion-reduce:transition-none ${
                      zoomed ? 'scale-[1.4]' : 'scale-100'
                    }`}
                  >
                    <WatchViewMedia
                      watch={watch}
                      view={views[active]}
                      sizes={zoomed ? ZOOM_SIZES : MAIN_SIZES}
                      priority={active === 0}
                      decorative
                      className="h-full w-full"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent"
              />
            </div>
          </button>

          <p className="pointer-events-none absolute top-5 left-5 z-10 border border-border/80 bg-background/55 px-3 py-2 font-body text-[0.625rem] tracking-[0.24em] text-ink uppercase backdrop-blur-sm">
            {watch.ref} · {watch.material}
          </p>

          <OfferBadge watch={watch} className="absolute top-5 right-5 z-10" />

          <p className="pointer-events-none absolute right-5 bottom-5 flex items-center gap-2 font-body text-[0.625rem] tracking-[0.2em] text-ink-muted uppercase">
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
              <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.3" />
              <path
                d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6"
                stroke="currentColor"
                strokeWidth="1.3"
              />
            </svg>
            Click to enlarge
          </p>
        </div>
      </div>

      {/* Mobile: swipe carousel with dots. */}
      <div className="lg:hidden">
        <div className="relative border border-border bg-surface-card">
          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {views.map((view, index) => (
              <div key={view.label} className="w-full shrink-0 snap-center">
                <button
                  type="button"
                  onClick={(event) => openLightbox(index, event.currentTarget)}
                  aria-label={`Enlarge the ${view.label.toLowerCase()} ${
                    view.study ? 'technical study' : 'photograph'
                  } of the ${watch.name}`}
                  className="block w-full focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-gold"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <WatchViewMedia
                      watch={watch}
                      view={view}
                      sizes="92vw"
                      priority={index === 0}
                      decorative
                      className="h-full w-full"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent"
                    />
                  </div>
                </button>
              </div>
            ))}
          </div>

          <p className="pointer-events-none absolute top-4 left-4 z-10 border border-border/80 bg-background/55 px-2.5 py-1.5 font-body text-[0.5625rem] tracking-[0.2em] text-ink uppercase backdrop-blur-sm">
            {watch.ref}
          </p>

          <OfferBadge watch={watch} className="absolute top-4 right-4 z-10" />

          <p className="pointer-events-none absolute bottom-4 left-4 z-10 font-body text-[0.5625rem] tracking-[0.2em] text-ink-muted uppercase">
            {views[active].label} · Swipe
          </p>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1">
          {views.map((view, index) => (
            <button
              key={view.label}
              type="button"
              onClick={() => scrollToView(index)}
              aria-label={`Show the ${view.label.toLowerCase()} view`}
              aria-current={active === index}
              className="flex h-11 w-11 items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <span
                aria-hidden="true"
                className={`block h-1.5 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  active === index ? 'w-6 bg-gold' : 'w-1.5 bg-border'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <ImageLightbox
            watch={watch}
            views={views}
            index={active}
            title={watch.name}
            onIndexChange={setActive}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
