import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { useEffect, useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  easeHero,
  eyebrowText,
  fadeUpSoft,
  heroStagger,
  lineGrow,
  maskReveal,
  outlineSheen,
  watchEnter,
  watchFloat,
} from '../lib/motion'
import { WatchFace } from '../components/watch/WatchFace'
import { startingPrice } from '../data/watches'

const headline = [
  { text: 'Precision', outlined: false },
  { text: 'Beyond', outlined: true },
  { text: 'Time', outlined: false },
]

const PRICE = startingPrice

export function Hero() {
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const watchRef = useRef<HTMLDivElement>(null)

  /* Scroll parallax — the watch trails the page, the ghost numerals lead it. */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const watchParallax = useTransform(scrollYProgress, [0, 1], [0, 90])
  const ghostParallax = useTransform(scrollYProgress, [0, 1], [0, -120])

  /* Pointer tilt + gold spotlight. */
  const tiltX = useSpring(0, { stiffness: 120, damping: 18, mass: 0.4 })
  const tiltY = useSpring(0, { stiffness: 120, damping: 18, mass: 0.4 })
  const spotX = useMotionValue(-600)
  const spotY = useMotionValue(-600)
  const spotXSpring = useSpring(spotX, { stiffness: 55, damping: 20, mass: 0.6 })
  const spotYSpring = useSpring(spotY, { stiffness: 55, damping: 20, mass: 0.6 })
  const spotlight = useMotionTemplate`radial-gradient(34rem circle at ${spotXSpring}px ${spotYSpring}px, color-mix(in srgb, var(--gold) 9%, transparent), transparent 70%)`

  /* Price count-up. */
  const price = useMotionValue(0)
  const priceLabel = useTransform(price, (value) => `CHF ${Math.round(value).toLocaleString('en-US')}`)

  useEffect(() => {
    if (reduceMotion) {
      price.set(PRICE)
      return
    }

    const controls = animate(price, PRICE, {
      duration: 1.4,
      delay: 0.9,
      ease: easeHero,
    })

    return () => controls.stop()
  }, [price, reduceMotion])

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (reduceMotion || event.pointerType !== 'mouse') return

    const bounds = event.currentTarget.getBoundingClientRect()
    spotX.set(event.clientX - bounds.left)
    spotY.set(event.clientY - bounds.top)

    const watch = watchRef.current?.getBoundingClientRect()
    if (!watch) return

    const offsetX = (event.clientX - (watch.left + watch.width / 2)) / watch.width
    const offsetY = (event.clientY - (watch.top + watch.height / 2)) / watch.height

    tiltY.set(Math.max(-1, Math.min(1, offsetX)) * 6)
    tiltX.set(Math.max(-1, Math.min(1, offsetY)) * -6)
  }

  function handlePointerLeave() {
    tiltX.set(0)
    tiltY.set(0)
    spotX.set(-600)
    spotY.set(-600)
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate overflow-x-clip"
    >
      <motion.div
        aria-hidden="true"
        style={{ background: spotlight }}
        className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
      />

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
        <div
          className="absolute top-[11.05rem] left-[28.22%] origin-top-left"
          style={{ transform: 'scaleX(0.655)' }}
        >
          <motion.span
            style={{
              y: reduceMotion ? 0 : ghostParallax,
              WebkitTextStroke: '1.2px var(--ghost-ink)',
              color: 'transparent',
            }}
            className="block font-condensed text-[32.64vw] leading-[0.82] font-normal tracking-[0.049em] select-none"
          >
            1952
          </motion.span>
        </div>
      </div>

      <div className="container-site relative">
        <div className="grid gap-16 pt-[clamp(2.5rem,3.65vw,3.95rem)] pb-[clamp(3rem,3.7vw,4rem)] lg:grid-cols-[minmax(0,45%)_minmax(0,55%)] lg:items-start lg:gap-0">
          {/* ---------------------------------------------------------------- */}
          {/* Copy                                                             */}
          {/* ---------------------------------------------------------------- */}
          <motion.div
            variants={heroStagger}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate="visible"
            className="relative z-10 max-w-[41.5rem]"
          >
            <div className="flex items-center gap-[clamp(0.9rem,1.45vw,1.55rem)]">
              <motion.span
                variants={lineGrow}
                className="block h-px w-[3rem] origin-left bg-gold"
              />
              <motion.span
                variants={eyebrowText}
                className="text-[clamp(0.75rem,0.868vw,0.9375rem)] tracking-[0.075em] text-gold uppercase"
              >
                Swiss made · Since 1887
              </motion.span>
            </div>

            <h1 className="mt-[1.68rem] font-heading leading-[clamp(3.7rem,9.43vw,10.19rem)] font-normal text-ink">
              {headline.map((line) => (
                <span key={line.text} className="block overflow-hidden">
                  <motion.span variants={maskReveal} className="block">
                    {line.outlined ? (
                      <motion.span
                        animate={reduceMotion ? undefined : outlineSheen}
                        className="relative top-[-0.15rem] block text-[clamp(3.25rem,7.93vw,8.56rem)] tracking-[0.1em] text-transparent uppercase [-webkit-text-stroke:0.015em_var(--gold)]"
                        style={{
                          backgroundImage:
                            'linear-gradient(100deg, transparent 34%, color-mix(in srgb, var(--gold-light) 65%, transparent) 50%, transparent 66%)',
                          backgroundSize: '220% 100%',
                          backgroundClip: 'text',
                          WebkitBackgroundClip: 'text',
                        }}
                      >
                        {line.text}
                      </motion.span>
                    ) : (
                      <span className="block text-[clamp(2.5rem,6.58vw,7.11rem)] tracking-[0.06em]">
                        {line.text}
                      </span>
                    )}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p
              variants={fadeUpSoft}
              className="mt-[0.35vw] max-w-[42rem] text-[clamp(1rem,1.376vw,1.49rem)] leading-[clamp(2rem,2.78vw,3rem)] text-ink-muted"
            >
              Each AURUM timepiece is a masterwork of mechanical precision, hand-assembled by
              master watchmakers in the Vallée de Joux. One hundred and forty-two individual
              components, infinite possibility.
            </motion.p>

            <motion.a
              href="#collection"
              variants={fadeUpSoft}
              style={{ borderRadius: '2.875rem 0 3.9375rem 0 / 2.875rem 0 4.625rem 0' }}
              className="group relative mt-[clamp(2.25rem,3.74vw,4.05rem)] flex h-[4.6875rem] w-full max-w-[41.4375rem] items-center justify-center overflow-hidden border border-cta-border bg-linear-to-r from-cta-from to-cta-to transition-transform duration-300 ease-out active:scale-[0.98]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
              <span className="relative z-10 text-[0.8125rem] font-medium tracking-[0.14em] text-ink uppercase transition-colors duration-300 group-hover:text-ink-on-gold">
                Explore collection
              </span>
            </motion.a>
          </motion.div>

          {/* ---------------------------------------------------------------- */}
          {/* Watch                                                            */}
          {/* ---------------------------------------------------------------- */}
          <div className="relative z-10 flex justify-center lg:mt-[2.86rem] lg:justify-end">
            <div className="w-[min(76vw,24rem)] lg:mr-[1.9%] lg:w-[56.4%]">
              <motion.div
                variants={watchEnter}
                initial={reduceMotion ? 'visible' : 'hidden'}
                animate="visible"
              >
                <motion.div
                  style={{
                    y: reduceMotion ? 0 : watchParallax,
                    rotateX: reduceMotion ? 0 : tiltX,
                    rotateY: reduceMotion ? 0 : tiltY,
                    transformPerspective: 1200,
                  }}
                >
                  <motion.div ref={watchRef} animate={reduceMotion ? undefined : watchFloat} className="relative">
                    <WatchFace />
                    {/* Fades the lower strap into the page, as in the design. */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-background via-background/80 to-transparent"
                    />
                  </motion.div>
                </motion.div>
              </motion.div>

              <motion.div
                variants={fadeUpSoft}
                initial={reduceMotion ? 'visible' : 'hidden'}
                animate="visible"
                className="mt-[clamp(2.5rem,3.7vw,3.95rem)] text-center"
              >
                <p className="font-serif text-[clamp(0.875rem,0.955vw,1.0625rem)] tracking-[0.05em] text-ink-muted uppercase">
                  Starting from
                </p>
                <motion.p className="mt-0 font-serif text-[clamp(1.75rem,2.43vw,2.625rem)] leading-none tracking-[0.01em] text-gold">
                  {priceLabel}
                </motion.p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

