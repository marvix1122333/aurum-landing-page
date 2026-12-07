import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

const items = ['Perpetual Movement', 'Water Resistant 300M', 'Since 1952', 'Swiss Made']

/** Seconds for one full pass of the strip. */
const LOOP_SECONDS = 40

export function Ticker() {
  const reduceMotion = useReducedMotion()
  const [paused, setPaused] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const halfWidth = useRef(0)
  const x = useMotionValue(0)

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const measure = () => {
      halfWidth.current = track.scrollWidth / 2
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(track)

    return () => observer.disconnect()
  }, [])

  useAnimationFrame((_, delta) => {
    if (reduceMotion || paused || halfWidth.current === 0) return

    const step = (halfWidth.current / LOOP_SECONDS) * (delta / 1000)
    x.set((x.get() - step) % halfWidth.current)
  })

  return (
    <section
      aria-label="AURUM specifications"
      className="relative overflow-hidden border-y border-border bg-background-alt"
    >
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        className="flex h-[clamp(5rem,8.45vw,9.125rem)] items-center [mask-image:linear-gradient(to_right,transparent,black_1%,black_99%,transparent)]"
      >
        <motion.div ref={trackRef} style={{ x }} className="flex w-max items-center">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="flex items-center gap-[clamp(2.5rem,7.32vw,7.9rem)] pr-[clamp(2.5rem,7.32vw,7.9rem)]"
            >
              {items.map((item) => (
                <div key={item} className="flex items-center gap-[clamp(2.5rem,7.32vw,7.9rem)]">
                  <span className="font-condensed text-[clamp(0.875rem,1.355vw,1.46rem)] tracking-[0.12em] whitespace-nowrap text-ticker-ink uppercase">
                    {item}
                  </span>
                  <img
                    src="/icons/watch-glyph.svg"
                    alt=""
                    className="h-[clamp(1rem,1.285vw,1.39rem)] w-auto shrink-0"
                  />
                </div>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
