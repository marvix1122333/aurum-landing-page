import { useReducedMotion } from 'framer-motion'
import { useEffect, useRef } from 'react'

type Hands = {
  second: HTMLElement
  minute: HTMLElement
  hour: HTMLElement
}

/**
 * Angles the artwork's hands are drawn at, clockwise from 12 o'clock. The SVG
 * poses the hour hand at 1:30 and the minute hand at 10:20, so every live angle
 * is offset by the pose it was drawn in.
 */
const DRAWN_ANGLE = { hour: 45.224, minute: 310.245, second: 102.476 }

/**
 * Hero watch artwork. The dial, case and hands live in an SVG document, so we
 * mount it as an <object> and drive the three hands from the visitor's clock:
 * the second hand ticks once a second like a classic deadbeat movement, while
 * the minute and hour hands sweep. Reduced-motion visitors get one correct,
 * still frame.
 */
export function WatchFace() {
  const objectRef = useRef<HTMLObjectElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const object = objectRef.current
    if (!object) return

    let frame = 0
    let lastTick = -1
    let attached = false

    const readHands = (): Hands | null => {
      const doc = object.contentDocument
      if (!doc) return null

      const second = doc.getElementById('aurum-second-hand')
      const minute = doc.getElementById('aurum-minute-hand')
      const hour = doc.getElementById('aurum-hour-hand')

      return second && minute && hour ? { second, minute, hour } : null
    }

    const paint = (schedule: boolean) => {
      const hands = readHands()
      if (!hands) {
        attached = false
        return
      }

      // `new Date()` is the visitor's own clock, so the dial always reads their
      // local time — no timezone is assumed anywhere in the artwork.
      const now = new Date()
      const seconds = now.getSeconds() + now.getMilliseconds() / 1000
      // A classic deadbeat seconds hand: one tick per second, on the second.
      const tick = Math.floor(seconds)
      const minutes = now.getMinutes() + seconds / 60
      const hours = (now.getHours() % 12) + minutes / 60

      hands.minute.style.transform = `rotate(${(minutes * 6 - DRAWN_ANGLE.minute).toFixed(3)}deg)`
      hands.hour.style.transform = `rotate(${(hours * 30 - DRAWN_ANGLE.hour).toFixed(3)}deg)`

      if (tick !== lastTick || !schedule) {
        lastTick = tick
        hands.second.style.transform = `rotate(${(tick * 6 - DRAWN_ANGLE.second).toFixed(3)}deg)`
      }

      if (schedule) frame = requestAnimationFrame(() => paint(true))
    }

    const start = () => {
      if (attached) return
      if (!readHands()) return
      attached = true
      lastTick = -1
      paint(!reduceMotion)
    }

    object.addEventListener('load', start)
    start()
    // An <object> can finish parsing before the effect attaches; retry once.
    const retry = window.setTimeout(start, 400)

    return () => {
      window.clearTimeout(retry)
      object.removeEventListener('load', start)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduceMotion])

  return (
    <object
      ref={objectRef}
      data="/icons/hero-watch.svg"
      type="image/svg+xml"
      role="img"
      aria-label="AURUM timepiece with a hand-finished steel case, cream dial and running hands"
      className="block h-auto w-full select-none"
    >
      AURUM timepiece with a hand-finished steel case and cream dial
    </object>
  )
}
