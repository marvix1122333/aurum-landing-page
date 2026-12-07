import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion'
import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent, RefObject } from 'react'
import { Link } from 'react-router'
import { useCountUp } from '../hooks/useCountUp'
import { easeHero, fadeUpSoft, maskReveal } from '../lib/motion'

/** The gold panel is wiped open from its leading edge. */
const panelWipe: Variants = {
  hidden: { clipPath: 'inset(0% 100% 0% 0%)' },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 1.15, ease: easeHero },
  },
}

/** Content waits for the wipe, then arrives line by line. */
const panelContent: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } },
}

/**
 * The craftsmanship panel: a solid gold half that wipes in from the left,
 * beside a dark dial keeping real local time. The rings answer the pointer
 * with a small parallax and turn slowly as the section crosses the viewport.
 */
export function ArtOfMovement() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  /* The panel clips itself to zero before it opens, so the section — not the
     panel — is what tells us when to start. */
  const inView = useInView(sectionRef, { once: true, amount: 0.25 })
  const { ref: countRef, text: hours } = useCountUp(400, {
    duration: 1.5,
    delay: 0.9,
    trigger: inView,
  })

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      aria-labelledby="craftsmanship-heading"
      className="relative grid overflow-hidden bg-background lg:grid-cols-2"
    >
      <motion.div
        variants={panelWipe}
        initial={reduceMotion ? false : 'hidden'}
        animate={reduceMotion || inView ? 'visible' : 'hidden'}
        className="relative bg-gold px-[clamp(1.5rem,6.94vw,7.5rem)] py-[clamp(3.5rem,8.4vw,9rem)]"
      >
        <motion.div variants={panelContent} className="max-w-[39rem]">
          <h2
            id="craftsmanship-heading"
            className="font-serif text-[clamp(2.75rem,5vw,5.4rem)] leading-[1.06] font-medium tracking-[0.01em] text-ink-on-gold"
          >
            <span className="block overflow-hidden">
              <motion.span variants={maskReveal} className="block">
                The Art of
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span variants={maskReveal} className="block italic">
                Movement
              </motion.span>
            </span>
          </h2>

          <motion.p
            variants={fadeUpSoft}
            className="mt-[clamp(2rem,3.5vw,3.5rem)] max-w-[35rem] font-body text-[clamp(0.9375rem,1.05vw,1.125rem)] leading-[1.95] text-ink-on-gold/85"
          >
            Every AURUM movement is born from{' '}
            <motion.span
              ref={countRef}
              className="font-serif text-[1.18em] leading-none tracking-[0.02em] text-ink-on-gold italic"
            >
              {hours}
            </motion.span>{' '}
            hours of hand-finishing. Each component is beveled, polished, and decorated by
            craftsmen who have spent decades mastering their art. This is not manufacturing — this
            is watchmaking.
          </motion.p>

          <motion.div variants={fadeUpSoft} className="mt-[clamp(2.25rem,4.4vw,4.5rem)]">
            <Link
              to="/craftsmanship"
              className="group relative flex h-[clamp(3.5rem,4vw,4.25rem)] w-full items-center justify-center gap-4 overflow-hidden border border-ink-on-gold/20 font-body text-[0.6875rem] font-medium tracking-[0.24em] text-gold uppercase transition-[color,font-weight] duration-300 hover:font-bold hover:text-gold-bright focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-on-gold motion-reduce:transition-none"
              style={{
                backgroundImage:
                  'linear-gradient(90deg, var(--background) 56%, color-mix(in srgb, var(--gold) 22%, var(--background)) 100%)',
              }}
            >
              <span className="relative z-10">Discover craftsmanship</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 32 16"
                fill="none"
                className="relative z-10 h-4 w-8 transition-transform duration-500 ease-out group-hover:translate-x-2"
              >
                <path d="M0 8h29M22 1l7 7-7 7" stroke="currentColor" strokeWidth="1.2" />
              </svg>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-1/2 translate-x-full bg-gold/15 transition-transform duration-700 ease-out group-hover:translate-x-0 motion-reduce:transition-none"
              />
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      <CraftDial sectionRef={sectionRef} />
    </section>
  )
}

/**
 * A dark, floating dial. The rings turn with scroll and lean towards the
 * pointer; the hands are set from the visitor's own clock, with a sweeping
 * seconds hand. It is decoration, so it stays out of the accessibility tree.
 */
function CraftDial({ sectionRef }: { sectionRef: RefObject<HTMLElement | null> }) {
  const reduceMotion = useReducedMotion()
  const hourRef = useRef<HTMLDivElement>(null)
  const minuteRef = useRef<HTMLDivElement>(null)
  const secondRef = useRef<HTMLDivElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const ringRotate = useTransform(scrollYProgress, [0, 1], [-20, 20])

  const parallaxX = useSpring(0, { stiffness: 55, damping: 18, mass: 0.5 })
  const parallaxY = useSpring(0, { stiffness: 55, damping: 18, mass: 0.5 })

  useEffect(() => {
    const place = () => {
      const now = new Date()
      const seconds = now.getSeconds() + now.getMilliseconds() / 1000
      const minutes = now.getMinutes() + seconds / 60
      const hour = (now.getHours() % 12) + minutes / 60

      if (hourRef.current) hourRef.current.style.transform = `rotate(${hour * 30}deg)`
      if (minuteRef.current) minuteRef.current.style.transform = `rotate(${minutes * 6}deg)`
      if (secondRef.current) secondRef.current.style.transform = `rotate(${seconds * 6}deg)`
    }

    place()
    if (reduceMotion) return

    let frame = requestAnimationFrame(function tick() {
      place()
      frame = requestAnimationFrame(tick)
    })

    return () => cancelAnimationFrame(frame)
  }, [reduceMotion])

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    parallaxX.set(((event.clientX - rect.left) / rect.width - 0.5) * 18)
    parallaxY.set(((event.clientY - rect.top) / rect.height - 0.5) * 18)
  }

  function handlePointerLeave() {
    parallaxX.set(0)
    parallaxY.set(0)
  }

  return (
    <div
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative flex min-h-[clamp(24rem,50vw,54rem)] items-center justify-center overflow-hidden bg-background"
    >
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, color-mix(in srgb, var(--glow) 20%, transparent), transparent 62%)',
        }}
      />

      <motion.div
        style={{ x: reduceMotion ? 0 : parallaxX, y: reduceMotion ? 0 : parallaxY }}
        className="relative aspect-square w-[min(76%,30rem)]"
      >
        <motion.div
          style={{ rotate: reduceMotion ? 0 : ringRotate }}
          className="absolute inset-0"
        >
          <div className="absolute inset-0 rounded-full border border-gold/20" />
          <div className="absolute inset-[6.5%] rounded-full border border-gold/12" />
          {Array.from({ length: 12 }).map((_, index) => (
            <div
              key={index}
              className="absolute inset-0"
              style={{ transform: `rotate(${index * 30}deg)` }}
            >
              <span
                className={`absolute top-[2.4%] left-1/2 -translate-x-1/2 ${
                  index % 3 === 0 ? 'h-[2.4%] w-[2px] bg-gold/55' : 'h-[1.4%] w-px bg-gold/30'
                }`}
              />
            </div>
          ))}
        </motion.div>

        <div
          className="absolute inset-[13%] rounded-full border border-gold/10"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, color-mix(in srgb, var(--surface-raised) 75%, var(--background)), var(--background) 78%)',
          }}
        />

        <img
          src="/icons/aurum-mark.svg"
          alt=""
          className="absolute top-[17%] left-1/2 h-8 w-auto -translate-x-1/2 opacity-90"
        />

        {/* Hour hand. */}
        <div className="absolute bottom-1/2 left-1/2 h-[26%] w-[1.5px] -translate-x-1/2">
          <div ref={hourRef} className="h-full w-full origin-bottom bg-ink" />
        </div>

        {/* Minute hand. */}
        <div className="absolute bottom-1/2 left-1/2 h-[35%] w-px -translate-x-1/2">
          <div ref={minuteRef} className="h-full w-full origin-bottom bg-ink" />
        </div>

        {/* Seconds hand — one smooth revolution a minute. */}
        <div className="absolute bottom-1/2 left-1/2 h-[39%] w-px -translate-x-1/2">
          <div ref={secondRef} className="h-full w-full origin-bottom bg-gold/80" />
        </div>

        <div className="absolute top-1/2 left-1/2 flex h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/70 bg-background">
          <span className="h-1 w-1 rounded-full bg-gold" />
        </div>
      </motion.div>
    </div>
  )
}
