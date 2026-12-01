import { animate, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { useEffect, useRef } from 'react'
import { easeOut } from '../lib/motion'

type CountUpOptions = {
  /** Seconds the count-up runs for. */
  duration?: number
  /** Wait before starting, so a section can finish revealing itself first. */
  delay?: number
  /** Decimal places in the rendered value. */
  decimals?: number
  /**
   * Start the count from an external signal (for example a section that is
   * clipped while it waits to be revealed). Defaults to the ref entering view.
   */
  trigger?: boolean
}

/**
 * Counts from zero to `target` once the returned ref enters the viewport,
 * then stays put. The rendered value is a MotionValue, so only the text node
 * updates — the surrounding section never re-renders. Reduced-motion visitors
 * see the final number immediately.
 */
export function useCountUp(
  target: number,
  { duration = 1.8, delay = 0, decimals = 0, trigger }: CountUpOptions = {},
) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduceMotion = useReducedMotion()
  const inView = useInView(ref, { once: true, amount: 0.6 })
  const active = trigger ?? inView
  const value = useMotionValue(reduceMotion ? target : 0)
  const text = useTransform(value, (current) => current.toFixed(decimals))

  useEffect(() => {
    if (!active) return

    if (reduceMotion) {
      value.set(target)
      return
    }

    const controls = animate(value, target, { duration, delay, ease: easeOut })
    return () => controls.stop()
  }, [active, delay, duration, reduceMotion, target, value])

  return { ref, text }
}
