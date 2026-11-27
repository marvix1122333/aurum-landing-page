import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent as ReactPointerEvent } from 'react'
import { WatchCard, type Watch } from '../components/ui/WatchCard'
import { collectionStagger, eyebrowText, lineGrow, viewportOnce } from '../lib/motion'

const watches: Watch[] = [
  {
    number: '01',
    name: 'Regulateur',
    reference: 'REF. AU-001',
    material: 'ROSE GOLD',
    price: 'CHF 8,400',
    image: '/images/collection/regulateur.webp',
    alt: 'Regulateur rose gold watch with a cream dial on a brown leather strap',
  },
  {
    number: '02',
    name: 'Chronographe',
    reference: 'REF. AU-002',
    material: 'PLATINUM',
    price: 'CHF 14,200',
    image: '/images/collection/chronographe.webp',
    alt: 'Chronographe platinum watch with a black dial and a black mesh strap',
  },
  {
    number: '03',
    name: 'Tourbillon',
    reference: 'REF. AU-003',
    material: 'WHITE GOLD',
    price: 'CHF 32,000',
    image: '/images/collection/tourbillon.webp',
    alt: 'Tourbillon white gold watch with a black dial and a black mesh strap',
  },
  {
    number: '04',
    name: '[CHECK: name]',
    reference: 'REF. AU-004',
    material: '[CHECK]',
    price: 'CHF [CHECK]',
    image: '/images/collection/perpetuel.webp',
    alt: 'Perpetual calendar watch with a black dial and a steel case',
  },
]

const CURSOR_SIZE = 72

/**
 * "Our Collection" — a single horizontal row of pieces that runs past the
 * viewport edge. Desktop visitors drag it (with inertia) or use a trackpad's
 * horizontal scroll; touch visitors swipe it natively. Cards lift and dim on
 * hover, and a thin gold progress bar tracks how far along the row they are.
 */
export function Collection() {
  const reduceMotion = useReducedMotion()
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const settleRef = useRef<{ stop: () => void } | null>(null)
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScroll: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  })

  const [dragging, setDragging] = useState(false)
  const [hovered, setHovered] = useState<number | null>(null)
  const [finePointer, setFinePointer] = useState(false)

  /* Progress bar. */
  const progress = useMotionValue(0)
  const ratio = useMotionValue(1)
  const indicatorWidth = useTransform(ratio, (value) => `${Math.min(1, Math.max(0, value)) * 100}%`)
  const indicatorX = useTransform([progress, ratio], ([p, r]: number[]) =>
    r > 0 ? `${(p * (1 - r) / r) * 100}%` : '0%',
  )

  /* Custom drag cursor. */
  const cursorX = useSpring(0, { stiffness: 420, damping: 38, mass: 0.45 })
  const cursorY = useSpring(0, { stiffness: 420, damping: 38, mass: 0.45 })
  const cursorScale = useSpring(0, { stiffness: 320, damping: 28 })

  useEffect(() => {
    const query = window.matchMedia('(pointer: fine)')
    const update = () => setFinePointer(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const update = () => {
      const max = viewport.scrollWidth - viewport.clientWidth
      progress.set(max > 0 ? viewport.scrollLeft / max : 0)
      ratio.set(viewport.scrollWidth > 0 ? viewport.clientWidth / viewport.scrollWidth : 1)
    }

    update()
    viewport.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(viewport)

    return () => {
      viewport.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [progress, ratio])

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    /* A trackpad's sideways swipe drives the row, never the page. Lenis listens
       on the window, so stopping propagation keeps the two from fighting. */
    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return
      event.preventDefault()
      event.stopPropagation()
      const unit =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientWidth : 1
      viewport.scrollLeft += event.deltaX * unit
    }

    viewport.addEventListener('wheel', onWheel, { passive: false })
    return () => viewport.removeEventListener('wheel', onWheel)
  }, [])

  useEffect(() => {
    return () => settleRef.current?.stop()
  }, [])

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    const viewport = viewportRef.current
    if (!viewport) return

    settleRef.current?.stop()
    settleRef.current = null
    dragRef.current = {
      active: true,
      startX: event.clientX,
      startScroll: viewport.scrollLeft,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
    }
    viewport.setPointerCapture(event.pointerId)
    setDragging(true)
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (finePointer && event.pointerType === 'mouse') {
      cursorX.set(event.clientX)
      cursorY.set(event.clientY)
    }

    const drag = dragRef.current
    if (!drag.active) return
    const viewport = viewportRef.current
    if (!viewport) return

    viewport.scrollLeft = drag.startScroll - (event.clientX - drag.startX)

    const now = performance.now()
    const elapsed = now - drag.lastTime
    if (elapsed > 0) {
      drag.velocity = (event.clientX - drag.lastX) / elapsed
      drag.lastX = event.clientX
      drag.lastTime = now
    }
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (!drag.active) return
    drag.active = false
    setDragging(false)

    const viewport = viewportRef.current
    if (!viewport) return
    if (viewport.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId)
    }
    if (reduceMotion) return

    /* Throw the row on, then settle it against its limits. */
    const max = viewport.scrollWidth - viewport.clientWidth
    const projected = viewport.scrollLeft - drag.velocity * 320
    const target = Math.max(0, Math.min(max, projected))
    if (Math.abs(target - viewport.scrollLeft) < 1) return

    settleRef.current?.stop()
    settleRef.current = animate(viewport.scrollLeft, target, {
      duration: 0.9,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => {
        viewport.scrollLeft = value
      },
    })
  }

  function handlePointerEnter(event: ReactPointerEvent<HTMLDivElement>) {
    if (finePointer && event.pointerType === 'mouse') cursorScale.set(1)
  }

  function handlePointerLeave(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse') cursorScale.set(0)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return

    const viewport = viewportRef.current
    const track = trackRef.current
    const card = (event.target as HTMLElement).closest<HTMLElement>('[data-card]')
    if (!viewport || !track || !card) return

    event.preventDefault()
    const gap = Number.parseFloat(getComputedStyle(track).columnGap) || 0
    const step = card.offsetWidth + gap
    viewport.scrollBy({
      left: event.key === 'ArrowRight' ? step : -step,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }

  return (
    <section
      id="collection"
      aria-labelledby="collection-heading"
      className="relative overflow-hidden bg-background pt-[clamp(4.5rem,6.95vw,7.5rem)] pb-[clamp(2rem,3.82vw,4.125rem)]"
    >
      <motion.div
        initial={reduceMotion ? 'visible' : 'hidden'}
        whileInView="visible"
        viewport={viewportOnce}
        variants={collectionStagger}
        className="container-site flex items-center"
      >
        <motion.span
          aria-hidden="true"
          variants={lineGrow}
          className="h-px w-[clamp(2rem,2.72vw,2.94rem)] origin-left bg-gold"
        />
        <motion.h2
          id="collection-heading"
          variants={eyebrowText}
          className="ml-[clamp(1rem,1.45vw,1.55rem)] font-body text-[clamp(0.8125rem,0.93vw,1rem)] tracking-[0.12em] text-gold uppercase"
        >
          Our Collection
        </motion.h2>
        <motion.span
          variants={eyebrowText}
          className="ml-[clamp(0.75rem,1.16vw,1.25rem)] font-body text-[clamp(0.75rem,0.81vw,0.875rem)] text-ink-muted"
        >
          Limited Edition
        </motion.span>
      </motion.div>

      <div
        ref={viewportRef}
        role="region"
        aria-label="Collection pieces — drag, scroll sideways or use the arrow keys"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onKeyDown={handleKeyDown}
        className={`mt-[clamp(2.5rem,3.24vw,3.5rem)] overflow-x-auto overscroll-x-contain pt-2 pb-1 select-none [scrollbar-width:none] [@media(pointer:fine)]:cursor-none [&::-webkit-scrollbar]:hidden ${
          dragging ? 'cursor-grabbing' : ''
        }`}
      >
        <motion.div
          ref={trackRef}
          variants={collectionStagger}
          initial={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={viewportOnce}
          style={{
            paddingInline:
              'max(var(--container-gutter), calc((100% - var(--container-width)) / 2))',
          }}
          className="flex w-max items-stretch gap-[clamp(1.25rem,3.24vw,3.5rem)]"
        >
          {watches.map((watch, index) => (
            <WatchCard
              key={watch.number}
              watch={watch}
              dimmed={hovered !== null && hovered !== index}
              onHoverChange={(hovering) => setHovered(hovering ? index : null)}
            />
          ))}
        </motion.div>
      </div>

      <div aria-hidden="true" className="container-site mt-[clamp(2rem,2.78vw,3rem)]">
        <div className="relative h-px w-full bg-border">
          <motion.div
            style={{ width: indicatorWidth, x: indicatorX }}
            className="absolute inset-y-0 left-0 bg-gold"
          />
        </div>
      </div>

      {finePointer && (
        <motion.div
          aria-hidden="true"
          style={{
            x: cursorX,
            y: cursorY,
            scale: cursorScale,
            width: CURSOR_SIZE,
            height: CURSOR_SIZE,
          }}
          className="pointer-events-none fixed top-0 left-0 z-50 -ml-9 -mt-9 flex items-center justify-center rounded-full border border-gold bg-background/70 backdrop-blur-sm"
        >
          <span className="font-body text-[0.5625rem] tracking-[0.22em] text-gold uppercase">
            Drag
          </span>
        </motion.div>
      )}
    </section>
  )
}
