import { motion, useReducedMotion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react'
import type { WatchView } from '../../data/watches'
import { easeOut } from '../../lib/motion'
import { Picture } from '../ui/Picture'

type Transform = { scale: number; x: number; y: number }

const MIN_SCALE = 1
const MAX_SCALE = 4
const SWIPE_DISTANCE = 64
const DOUBLE_TAP_WINDOW = 280

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

type ImageLightboxProps = {
  views: WatchView[]
  index: number
  title: string
  onIndexChange: (index: number) => void
  onClose: () => void
}

/**
 * Full-screen photograph viewer. Keyboard arrows move between views, Escape
 * closes, touch swipes change view, and pinch / double-tap / double-click zoom
 * up to 4×. While zoomed, one finger or the mouse pans the photograph.
 */
export function ImageLightbox({
  views,
  index,
  title,
  onIndexChange,
  onClose,
}: ImageLightboxProps) {
  const reduceMotion = useReducedMotion()
  const lenis = useLenis()
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState<Transform>({ scale: 1, x: 0, y: 0 })

  const pointers = useRef(new Map<number, { x: number; y: number }>())
  const gesture = useRef<{ startX: number; startY: number; dx: number; moved: boolean } | null>(
    null,
  )
  const pinch = useRef<{ distance: number; scale: number; centerX: number; centerY: number } | null>(
    null,
  )
  const lastPinchAt = useRef(0)
  const tapTimer = useRef<number | null>(null)
  const suppressClick = useRef(false)
  const indexRef = useRef(index)
  const onIndexChangeRef = useRef(onIndexChange)

  const view = views[index]

  useEffect(() => {
    indexRef.current = index
  }, [index])

  useEffect(() => {
    onIndexChangeRef.current = onIndexChange
  }, [onIndexChange])

  function step(direction: 1 | -1) {
    onIndexChangeRef.current((indexRef.current + direction + views.length) % views.length)
  }

  function resetZoom() {
    setTransform({ scale: 1, x: 0, y: 0 })
  }

  function zoomAt(clientX: number, clientY: number) {
    const bounds = stageRef.current?.getBoundingClientRect()
    if (!bounds) return

    if (transform.scale > 1) {
      resetZoom()
      return
    }

    const scale = 2.5
    const offsetX = clientX - (bounds.left + bounds.width / 2)
    const offsetY = clientY - (bounds.top + bounds.height / 2)
    setTransform({ scale, x: -offsetX * (scale - 1), y: -offsetY * (scale - 1) })
  }

  function pointerDistance() {
    const [first, second] = [...pointers.current.values()]
    if (!first || !second) return 1
    return Math.hypot(first.x - second.x, first.y - second.y) || 1
  }

  useEffect(() => {
    lenis?.stop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }

      if (event.key === 'ArrowRight') {
        step(1)
        return
      }

      if (event.key === 'ArrowLeft') {
        step(-1)
        return
      }

      if (event.key === '+' || event.key === '=') {
        setTransform((current) => ({ ...current, scale: clamp(current.scale + 0.5, 1, MAX_SCALE) }))
      }

      if (event.key === '-') {
        setTransform((current) => {
          const scale = clamp(current.scale - 0.5, MIN_SCALE, MAX_SCALE)
          return scale === 1 ? { scale: 1, x: 0, y: 0 } : { ...current, scale }
        })
      }

      if (event.key === '0') resetZoom()

      if (event.key !== 'Tab') return

      const nodes = focusables()
      if (nodes.length === 0) return
      const active = nodes.indexOf(document.activeElement as HTMLElement)
      if (event.shiftKey && (active <= 0 || active === -1)) {
        event.preventDefault()
        nodes[nodes.length - 1]?.focus()
      } else if (!event.shiftKey && (active === nodes.length - 1 || active === -1)) {
        event.preventDefault()
        nodes[0]?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      if (tapTimer.current) window.clearTimeout(tapTimer.current)
      lenis?.start()
    }
    // The lightbox owns the keyboard for as long as it is mounted.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lenis, onClose])

  useEffect(() => {
    setTransform({ scale: 1, x: 0, y: 0 })
  }, [index])

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'mouse' && event.button !== 0) return

    event.currentTarget.setPointerCapture?.(event.pointerId)
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (pointers.current.size === 1) {
      gesture.current = { startX: event.clientX, startY: event.clientY, dx: 0, moved: false }
      pinch.current = null
      return
    }

    if (pointers.current.size === 2) {
      const [first, second] = [...pointers.current.values()]
      lastPinchAt.current = performance.now()
      pinch.current = {
        distance: pointerDistance(),
        scale: transform.scale,
        centerX: (first.x + second.x) / 2,
        centerY: (first.y + second.y) / 2,
      }
      gesture.current = null
    }
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const previous = pointers.current.get(event.pointerId)
    if (!previous) return
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })

    if (pointers.current.size >= 2 && pinch.current) {
      const [first, second] = [...pointers.current.values()]
      const centerX = (first.x + second.x) / 2
      const centerY = (first.y + second.y) / 2
      const scale = clamp(
        (pinch.current.scale * pointerDistance()) / pinch.current.distance,
        MIN_SCALE,
        MAX_SCALE,
      )
      const shiftX = centerX - pinch.current.centerX
      const shiftY = centerY - pinch.current.centerY
      pinch.current.centerX = centerX
      pinch.current.centerY = centerY

      setTransform((current) => ({
        ...current,
        scale,
        x: current.x + shiftX,
        y: current.y + shiftY,
      }))
      return
    }

    if (!gesture.current) return

    const dx = event.clientX - gesture.current.startX
    gesture.current.dx = dx
    if (Math.abs(dx) > 6 || Math.abs(event.clientY - gesture.current.startY) > 6) {
      gesture.current.moved = true
    }

    if (transform.scale > 1) {
      const bounds = stageRef.current?.getBoundingClientRect()
      const stepX = event.clientX - previous.x
      const stepY = event.clientY - previous.y

      setTransform((current) => {
        const limitX = ((bounds?.width ?? 0) * (current.scale - 1)) / 2
        const limitY = ((bounds?.height ?? 0) * (current.scale - 1)) / 2
        return {
          ...current,
          x: clamp(current.x + stepX, -limitX, limitX),
          y: clamp(current.y + stepY, -limitY, limitY),
        }
      })
    }
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    pointers.current.delete(event.pointerId)

    if (pointers.current.size === 1 && pinch.current) {
      pinch.current = null
      const remaining = [...pointers.current.values()][0]
      if (remaining) {
        gesture.current = {
          startX: remaining.x,
          startY: remaining.y,
          dx: 0,
          moved: false,
        }
      }
      return
    }

    if (pointers.current.size > 0) return

    const current = gesture.current
    gesture.current = null
    pinch.current = null
    if (!current) return

    if (current.moved) suppressClick.current = true
    if (transform.scale > 1) return

    if (Math.abs(current.dx) > SWIPE_DISTANCE) {
      step(current.dx < 0 ? 1 : -1)
    }
  }

  /**
   * Double tap/click zooms at the pointer. Clicks that follow a pan, swipe or
   * pinch are ignored so those gestures never toggle the zoom by accident.
   */
  function handleStageClick(event: ReactMouseEvent<HTMLDivElement>) {
    if ((event.target as HTMLElement).closest('button')) return
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }
    if (performance.now() - lastPinchAt.current < 600) return

    if (tapTimer.current) {
      window.clearTimeout(tapTimer.current)
      tapTimer.current = null
      zoomAt(event.clientX, event.clientY)
      return
    }

    tapTimer.current = window.setTimeout(() => {
      tapTimer.current = null
    }, DOUBLE_TAP_WINDOW)
  }

  return createPortal(
    <motion.div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photographs`}
      initial={reduceMotion ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25, ease: easeOut }}
      className="fixed inset-0 z-[100] flex flex-col bg-background"
    >
      <div className="flex items-center justify-between gap-4 px-[clamp(1.25rem,4vw,3rem)] pt-[max(1.25rem,env(safe-area-inset-top))] pb-4">
        <p className="font-body text-[0.625rem] tracking-[0.24em] text-ink-muted uppercase">
          {title} <span className="text-gold">— {view.label}</span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photographs"
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-border text-ink transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </button>
      </div>

      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClick={handleStageClick}
        className="relative flex flex-1 touch-none items-center justify-center overflow-hidden px-[clamp(1rem,5vw,5rem)] select-none"
      >
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous view"
          className="absolute top-1/2 left-[clamp(0.5rem,2vw,2rem)] z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-border/80 bg-background/70 text-ink backdrop-blur-sm transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="M15 5l-7 7 7 7" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </button>

        <motion.figure
          key={view.src + view.label}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reduceMotion ? 0 : 0.35, ease: easeOut }}
          style={{
            width: 'min(92vw, 57.6dvh)',
            aspectRatio: '4 / 5',
          }}
          className="relative max-h-[72dvh] cursor-grab active:cursor-grabbing"
        >
          <div
            style={{
              transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`,
              transition: reduceMotion ? 'none' : 'transform 180ms ease-out',
            }}
            className="h-full w-full"
          >
            <Picture
              src={view.src}
              alt={view.alt}
              sizes="92vw"
              position={view.position}
              scale={view.scale}
              className="h-full w-full border border-border"
            />
          </div>
        </motion.figure>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next view"
          className="absolute top-1/2 right-[clamp(0.5rem,2vw,2rem)] z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center border border-border/80 bg-background/70 text-ink backdrop-blur-sm transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
            <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="1.3" />
          </svg>
        </button>
      </div>

      <div className="flex flex-col items-center gap-3 px-[clamp(1.25rem,4vw,3rem)] pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="flex flex-wrap items-center justify-center gap-6">
          {views.map((item, itemIndex) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onIndexChange(itemIndex)}
              aria-pressed={itemIndex === index}
              className={`flex min-h-11 items-center gap-2 font-body text-[0.625rem] tracking-[0.22em] uppercase transition-colors ${
                itemIndex === index ? 'text-gold' : 'text-ink-muted hover:text-ink'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-1 w-1 rotate-45 ${itemIndex === index ? 'bg-gold' : 'bg-border'}`}
              />
              {item.label}
            </button>
          ))}
        </div>
        <p className="font-body text-[0.5625rem] tracking-[0.18em] text-ink-muted/70 uppercase">
          Swipe to change · Pinch or double-tap to zoom
        </p>
      </div>
    </motion.div>,
    document.body,
  )
}
