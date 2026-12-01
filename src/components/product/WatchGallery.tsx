import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import type { Watch } from '../../data/watches'
import { easeOut } from '../../lib/motion'

type View = { src: string; label: string; alt: string }

/**
 * Product photography with two views, a cursor-following loupe on hover and a
 * full-screen lightbox. Arrow keys move between views while the lightbox is
 * open; Escape closes it and focus returns to the frame.
 */
export function WatchGallery({ watch }: { watch: Watch }) {
  const views: View[] = [
    {
      src: watch.image,
      label: 'Full view',
      alt: `${watch.name} in ${watch.material}, full view`,
    },
    {
      src: watch.detailImage,
      label: 'Dial detail',
      alt: `${watch.name} dial detail`,
    },
  ]

  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [origin, setOrigin] = useState('50% 50%')
  const [lightbox, setLightbox] = useState(false)
  const frameRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lightboxRef = useRef<HTMLDivElement>(null)
  const lenis = useLenis()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!lightbox) return

    lenis?.stop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const focusables = () =>
      Array.from(
        lightboxRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setLightbox(false)
        window.setTimeout(() => frameRef.current?.focus(), 0)
        return
      }

      if (event.key === 'ArrowRight') setActive((index) => (index + 1) % views.length)
      if (event.key === 'ArrowLeft') setActive((index) => (index - 1 + views.length) % views.length)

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

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      lenis?.start()
    }
  }, [lightbox, lenis, views.length])

  function handlePointerMove(event: ReactPointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse') return
    const bounds = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - bounds.left) / bounds.width) * 100
    const y = ((event.clientY - bounds.top) / bounds.height) * 100
    setOrigin(`${x}% ${y}%`)
  }

  function closeLightbox() {
    setLightbox(false)
    window.setTimeout(() => frameRef.current?.focus(), 0)
  }

  return (
    <div>
      <div className="relative border border-border bg-surface-card">
        <button
          ref={frameRef}
          type="button"
          onClick={() => setLightbox(true)}
          onPointerEnter={(event) => event.pointerType === 'mouse' && setZoom(true)}
          onPointerLeave={() => setZoom(false)}
          onPointerMove={handlePointerMove}
          aria-label={`Enlarge photograph of the ${watch.name}`}
          className="group block w-full cursor-zoom-in overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
        >
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={views[active].src}
              alt={views[active].alt}
              width={1200}
              height={1500}
              draggable={false}
              style={{
                transformOrigin: origin,
                transform: zoom ? 'scale(1.55)' : 'scale(1)',
              }}
              className="h-full w-full object-cover object-center transition-transform duration-500 ease-out motion-reduce:transition-none motion-reduce:transform-none"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/35 via-transparent to-transparent"
            />
          </div>
        </button>

        <p className="pointer-events-none absolute top-5 left-5 border border-border/80 bg-background/55 px-3 py-2 font-body text-[0.625rem] tracking-[0.24em] text-ink uppercase backdrop-blur-sm">
          {watch.ref} · {watch.material}
        </p>

        <p className="pointer-events-none absolute right-5 bottom-5 flex items-center gap-2 font-body text-[0.625rem] tracking-[0.2em] text-ink-muted uppercase">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
            <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" stroke="currentColor" strokeWidth="1.3" />
          </svg>
          Click to enlarge
        </p>
      </div>

      <div className="mt-4 flex gap-3">
        {views.map((view, index) => (
          <button
            key={view.label}
            type="button"
            onClick={() => setActive(index)}
            aria-pressed={active === index}
            className={`group relative w-[7.5rem] border transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
              active === index ? 'border-gold' : 'border-border hover:border-gold/50'
            }`}
          >
            <img
              src={view.src}
              alt=""
              width={1200}
              height={1500}
              loading="lazy"
              className={`aspect-[4/5] w-full object-cover transition-opacity duration-300 ${
                active === index ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'
              }`}
            />
            <span className="block border-t border-border py-2 font-body text-[0.5625rem] tracking-[0.18em] text-ink-muted uppercase">
              {view.label}
            </span>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {lightbox && (
          <motion.div
            ref={lightboxRef}
            role="dialog"
            aria-modal="true"
            aria-label={`${watch.name} photograph`}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: easeOut }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur-md"
          >
            <div className="flex items-center justify-between px-[clamp(1.25rem,4vw,3rem)] py-5">
              <p className="font-body text-[0.6875rem] tracking-[0.24em] text-ink-muted uppercase">
                {watch.name} — {views[active].label}
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close photograph"
                className="flex h-11 w-11 items-center justify-center border border-border text-ink transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                  <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
            </div>

            <div
              className="flex flex-1 items-center justify-center px-[clamp(1rem,5vw,5rem)] pb-6"
              onClick={(event) => event.stopPropagation()}
            >
              <motion.img
                key={views[active].src}
                src={views[active].src}
                alt={views[active].alt}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35, ease: easeOut }}
                className="max-h-[80dvh] w-auto max-w-full border border-border object-contain"
              />
            </div>

            <div
              className="flex items-center justify-center gap-8 pb-8"
              onClick={(event) => event.stopPropagation()}
            >
              {views.map((view, index) => (
                <button
                  key={view.label}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-pressed={active === index}
                  className={`flex min-h-11 items-center font-body text-[0.6875rem] tracking-[0.22em] uppercase transition-colors ${
                    active === index ? 'text-gold' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {view.label}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
