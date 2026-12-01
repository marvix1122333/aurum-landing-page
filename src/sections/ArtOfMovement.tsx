import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router'
import { fadeUpSoft, maskReveal, staggerContainer } from '../lib/motion'

/**
 * The craftsmanship panel: a solid gold half-page beside a dark, slowly
 * turning watch face. The face trails the scroll slightly, and the gold
 * seconds hand makes one quiet revolution a minute.
 */
export function ArtOfMovement() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const dialY = useTransform(scrollYProgress, [0, 1], [48, -48])

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      aria-labelledby="craftsmanship-heading"
      className="grid bg-background lg:grid-cols-2"
    >
      <div className="bg-gold px-[clamp(1.5rem,6.94vw,7.5rem)] py-[clamp(3.5rem,8.4vw,9rem)]">
        <motion.div
          variants={staggerContainer}
          initial={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={{ once: true, amount: 0.35 }}
          className="max-w-[39rem]"
        >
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
            Every AURUM movement is born from 400 hours of hand-finishing. Each component is
            beveled, polished, and decorated by craftsmen who have spent decades mastering their
            art. This is not manufacturing — this is watchmaking.
          </motion.p>

          <motion.div variants={fadeUpSoft} className="mt-[clamp(2.25rem,4.4vw,4.5rem)]">
            <Link
              to="/collection"
              className="group relative flex h-[clamp(3.5rem,4vw,4.25rem)] w-full items-center justify-center gap-4 overflow-hidden border border-ink-on-gold/15 font-body text-[0.6875rem] font-medium tracking-[0.24em] text-gold uppercase transition-colors duration-300 hover:text-gold-bright focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-on-gold"
              style={{
                backgroundImage:
                  'linear-gradient(90deg, var(--background) 52%, color-mix(in srgb, var(--gold) 26%, var(--background)) 100%)',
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
                className="pointer-events-none absolute inset-y-0 right-0 w-1/2 translate-x-full bg-gold/10 transition-transform duration-700 ease-out group-hover:translate-x-0"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <div className="relative flex min-h-[clamp(26rem,48vw,54rem)] items-center justify-center overflow-hidden bg-background">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 46%, color-mix(in srgb, var(--glow) 20%, transparent), transparent 62%)',
          }}
        />

        <motion.div
          aria-hidden="true"
          style={{ y: reduceMotion ? 0 : dialY }}
          className="relative aspect-square w-[min(74%,31rem)]"
        >
          <div className="absolute inset-0 rounded-full border border-gold/20" />
          <div className="absolute inset-[6.5%] rounded-full border border-gold/12" />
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
            className="absolute top-[15%] left-1/2 h-9 w-auto -translate-x-1/2 opacity-90"
          />

          {/* Nine o'clock marker. */}
          <div className="absolute top-1/2 left-[8%] h-px w-[36%] -translate-y-1/2 bg-gold/80" />

          {/* Hour and minute hands. */}
          <div
            className="absolute bottom-1/2 left-1/2 h-[26%] w-px origin-bottom bg-ink"
            style={{ transform: 'translateX(-50%) rotate(-32deg)' }}
          />
          <div
            className="absolute bottom-1/2 left-1/2 h-[36%] w-px origin-bottom bg-ink"
            style={{ transform: 'translateX(-50%) rotate(24deg)' }}
          />

          {/* Seconds hand — one revolution a minute. */}
          <div
            className="absolute bottom-1/2 left-1/2 h-[30%] w-px origin-bottom"
            style={{ transform: 'translateX(-50%)' }}
          >
            <div className="h-full w-px origin-bottom bg-gold/75 motion-safe:animate-spin motion-safe:[animation-duration:60s]" />
          </div>

          <div className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/70 bg-background" />
        </motion.div>
      </div>
    </section>
  )
}
