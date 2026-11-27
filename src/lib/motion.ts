import type { TargetAndTransition, Transition, Variants } from 'framer-motion'

/** Shared easing curve for section entrances. */
export const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1]

/** Slower, more dramatic curve used by the hero reveal. */
export const easeHero: [number, number, number, number] = [0.16, 1, 0.3, 1]

export const defaultTransition: Transition = {
  duration: 0.8,
  ease: easeOut,
}

/** Fade + rise on scroll. Use with `initial="hidden" whileInView="visible"`. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: defaultTransition },
}

/** Pair with `fadeUp` on children for a staggered reveal. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
}

/** Sensible viewport defaults for whileInView on landing-page sections. */
export const viewportOnce = { once: true, amount: 0.2 } as const

/* -------------------------------------------------------------------------- */
/* Hero                                                                       */
/* -------------------------------------------------------------------------- */

/** Header settles down from above once on load. */
export const headerDrop: Variants = {
  hidden: { opacity: 0, y: -24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
}

/** Staggers the hero children: eyebrow → headline lines → copy → CTA. */
export const heroStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
}

/** Mask reveal — put on the inner span of an `overflow-hidden` line. */
export const maskReveal: Variants = {
  hidden: { y: '110%' },
  visible: {
    y: '0%',
    transition: { duration: 0.9, ease: easeHero },
  },
}

/** Soft fade + rise for paragraphs and small print. */
export const fadeUpSoft: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
}

/** Eyebrow label — fades in just after its gold rule has grown. */
export const eyebrowText: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: easeOut, delay: 0.25 },
  },
}

/** Gold rule that draws itself next to the eyebrow. */
export const lineGrow: Variants = {
  hidden: { scaleX: 0 },
  visible: {
    scaleX: 1,
    transition: { duration: 0.6, ease: easeHero },
  },
}

/** The watch rises into place with a slight counter-rotation. */
export const watchEnter: Variants = {
  hidden: { opacity: 0, scale: 0.92, rotate: -4 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { duration: 1.2, ease: easeHero, delay: 0.2 },
  },
}

/** Continuous idle float for the watch (transform only). */
export const watchFloat: TargetAndTransition = {
  y: [0, -8, 0],
  transition: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
}

/** Gold sheen that sweeps across the outlined word. */
export const outlineSheen: TargetAndTransition = {
  backgroundPosition: ['160% 50%', '-60% 50%'],
  transition: { duration: 1.5, repeat: Infinity, repeatDelay: 6.5, ease: 'easeInOut' },
}

/* -------------------------------------------------------------------------- */
/* Collection                                                                 */
/* -------------------------------------------------------------------------- */

/** Cards enter from the right, 0.1s apart. */
export const collectionStagger: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
}

/** One collection card: slides in from the right and fades up into place. */
export const collectionCard: Variants = {
  hidden: { opacity: 0, x: 64, y: 24 },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    transition: { duration: 0.8, ease: easeHero },
  },
}

/** The photograph is wiped in from the bottom, after its card has settled. */
export const collectionPhoto: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)' },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    transition: { duration: 0.9, ease: easeHero, delay: 0.12 },
  },
}
