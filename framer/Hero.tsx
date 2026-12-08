import { addPropertyControls, ControlType } from 'framer'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'
import {
  formatNumber,
  imageAlt,
  imageSrc,
  imageSrcSet,
  themeControls,
  themeVars,
  useAurumStyles,
  useCountUp,
  WatchDial,
} from './kit.tsx'
import type { ImageValue, ThemeProps } from './kit.tsx'

type HeadlineLine = { text?: string; outlined?: boolean }

type HeroProps = ThemeProps & {
  eyebrow?: string
  headline?: HeadlineLine[]
  body?: string
  ctaLabel?: string
  ctaHref?: string
  watchImage?: ImageValue
  watchAlt?: string
  showGhost?: boolean
  ghostText?: string
  showPrice?: boolean
  priceLabel?: string
  pricePrefix?: string
  price?: number
}

const entrance = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const lineIn = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
}

const softIn = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
}

const watchIn = {
  hidden: { opacity: 0, scale: 0.92, rotate: -4 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 1.2, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 },
  },
}

/**
 * AURUM hero — eyebrow, three-part display headline, watch, price and the
 * signature CTA. Parallax, pointer tilt and the idle float are all optional
 * and switch off under reduced-motion.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function Hero(props: HeroProps) {
  useAurumStyles()

  const {
    eyebrow = 'Swiss made · Since 1952',
    headline = [
      { text: 'Precision' },
      { text: 'Beyond', outlined: true },
      { text: 'Time' },
    ],
    body = 'Each AURUM timepiece is a masterwork of mechanical precision, hand-assembled by master watchmakers in the Vallée de Joux. One hundred and forty-two individual components, infinite possibility.',
    ctaLabel = 'Explore collection',
    ctaHref = '#collection',
    watchImage,
    watchAlt = 'AURUM timepiece',
    showGhost = true,
    ghostText = '1952',
    showPrice = true,
    priceLabel = 'Starting from',
    pricePrefix = 'CHF',
    price = 4900,
  } = props

  const reduce = useReducedMotion() ?? false
  const sectionRef = useRef<HTMLElement | null>(null)
  const watchRef = useRef<HTMLDivElement | null>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const watchParallax = useTransform(scrollYProgress, [0, 1], [0, 90])
  const ghostParallax = useTransform(scrollYProgress, [0, 1], [0, -120])

  const tiltX = useSpring(0, { stiffness: 120, damping: 18, mass: 0.4 })
  const tiltY = useSpring(0, { stiffness: 120, damping: 18, mass: 0.4 })

  const counted = useCountUp(price, { duration: 1.4, delay: 0.9 })
  const priceText = [pricePrefix, formatNumber(counted)].filter(Boolean).join(' ')
  const src = imageSrc(watchImage)

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== 'mouse') return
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
  }

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="aurum-root aurum-hero"
      style={themeVars(props)}
      aria-labelledby="aurum-hero-title"
    >
      {showGhost && (
        <div aria-hidden="true" className="aurum-hero__ghost">
          <motion.span
            style={{
              y: reduce ? 0 : ghostParallax,
              color: 'transparent',
              WebkitTextStroke: '1.2px var(--aurum-ghost)',
            }}
          >
            {ghostText}
          </motion.span>
        </div>
      )}

      <div className="aurum-container aurum-hero__inner">
        <div className="aurum-hero__grid">
          <motion.div
            className="aurum-hero__copy"
            variants={entrance}
            initial={reduce ? 'visible' : 'hidden'}
            animate="visible"
          >
            <p className="aurum-eyebrow">{eyebrow}</p>

            <h1 id="aurum-hero-title" className="aurum-hero__title">
              {headline.map((line, index) => (
                <span key={`${line.text}-${index}`} className="aurum-hero__line">
                  <motion.span variants={lineIn} style={{ display: 'block' }}>
                    <span
                      className={
                        line.outlined
                          ? 'aurum-hero__line--outline'
                          : 'aurum-hero__line--solid'
                      }
                      style={{
                        display: 'block',
                        backgroundImage: line.outlined
                          ? 'linear-gradient(100deg, transparent 34%, color-mix(in srgb, var(--aurum-gold-bright) 65%, transparent) 50%, transparent 66%)'
                          : undefined,
                        backgroundSize: line.outlined ? '220% 100%' : undefined,
                        backgroundClip: line.outlined ? 'text' : undefined,
                        WebkitBackgroundClip: line.outlined ? 'text' : undefined,
                      }}
                    >
                      {line.text}
                    </span>
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p className="aurum-hero__body" variants={softIn}>
              {body}
            </motion.p>

            <motion.div className="aurum-hero__cta" variants={softIn}>
              <a className="aurum-btn aurum-btn--hero" href={ctaHref}>
                <span>{ctaLabel}</span>
              </a>
            </motion.div>
          </motion.div>

          <div className="aurum-hero__watch">
            <motion.div
              variants={watchIn}
              initial={reduce ? 'visible' : 'hidden'}
              animate="visible"
            >
              <motion.div
                style={{
                  y: reduce ? 0 : watchParallax,
                  rotateX: reduce ? 0 : tiltX,
                  rotateY: reduce ? 0 : tiltY,
                  transformPerspective: 1200,
                }}
              >
                <motion.div
                  ref={watchRef}
                  animate={
                    reduce
                      ? undefined
                      : {
                          y: [0, -8, 0],
                          transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                        }
                  }
                  style={{ position: 'relative' }}
                >
                  {src ? (
                    <img src={src} srcSet={imageSrcSet(watchImage)} alt={imageAlt(watchImage, watchAlt)} />
                  ) : (
                    <WatchDial label="AURUM" />
                  )}
                  <div aria-hidden="true" className="aurum-hero__fade" />
                </motion.div>
              </motion.div>
            </motion.div>

            {showPrice && (
              <motion.div
                className="aurum-hero__price"
                variants={softIn}
                initial={reduce ? 'visible' : 'hidden'}
                animate="visible"
              >
                <p className="aurum-hero__price-label">{priceLabel}</p>
                <p className="aurum-hero__price-value">{priceText}</p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

Hero.defaultProps = {
  eyebrow: 'Swiss made · Since 1952',
  headline: [
    { text: 'Precision' },
    { text: 'Beyond', outlined: true },
    { text: 'Time' },
  ],
  body: 'Each AURUM timepiece is a masterwork of mechanical precision, hand-assembled by master watchmakers in the Vallée de Joux. One hundred and forty-two individual components, infinite possibility.',
  ctaLabel: 'Explore collection',
  ctaHref: '#collection',
  showGhost: true,
  ghostText: '1952',
  showPrice: true,
  priceLabel: 'Starting from',
  pricePrefix: 'CHF',
  price: 4900,
}

addPropertyControls(Hero, {
  eyebrow: { type: ControlType.String, title: 'Eyebrow', defaultValue: 'Swiss made · Since 1952' },
  headline: {
    type: ControlType.Array,
    title: 'Headline',
    maxCount: 5,
    control: {
      type: ControlType.Object,
      controls: {
        text: { type: ControlType.String, defaultValue: 'Precision' },
        outlined: { type: ControlType.Boolean, title: 'Outline', defaultValue: false },
      },
    },
    defaultValue: [
      { text: 'Precision', outlined: false },
      { text: 'Beyond', outlined: true },
      { text: 'Time', outlined: false },
    ],
  },
  body: {
    type: ControlType.String,
    title: 'Body',
    displayTextArea: true,
    defaultValue:
      'Each AURUM timepiece is a masterwork of mechanical precision, hand-assembled by master watchmakers in the Vallée de Joux. One hundred and forty-two individual components, infinite possibility.',
  },
  ctaLabel: { type: ControlType.String, title: 'CTA label', defaultValue: 'Explore collection' },
  ctaHref: { type: ControlType.String, title: 'CTA link', defaultValue: '#collection' },
  watchImage: {
    type: ControlType.ResponsiveImage,
    title: 'Watch image',
    description: 'Leave empty to show the drawn dial.',
  },
  watchAlt: { type: ControlType.String, title: 'Watch alt text', defaultValue: 'AURUM timepiece' },
  showGhost: { type: ControlType.Boolean, title: 'Ghost numeral', defaultValue: true },
  ghostText: { type: ControlType.String, title: 'Ghost text', defaultValue: '1952' },
  showPrice: { type: ControlType.Boolean, title: 'Show price', defaultValue: true },
  priceLabel: { type: ControlType.String, title: 'Price label', defaultValue: 'Starting from' },
  pricePrefix: { type: ControlType.String, title: 'Currency', defaultValue: 'CHF' },
  price: { type: ControlType.Number, title: 'Price', defaultValue: 4900, min: 0, step: 100 },
  ...themeControls,
})
