import { addPropertyControls, ControlType } from 'framer'
import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import {
  Arrow,
  AurumMark,
  formatNumber,
  themeControls,
  themeVars,
  useAurumStyles,
  useCountUp,
  useInView,
} from './kit.tsx'
import type { ThemeProps } from './kit.tsx'

type CraftsmanshipProps = ThemeProps & {
  titleLine1?: string
  titleLine2?: string
  body?: string
  count?: number
  ctaLabel?: string
  ctaHref?: string
  showDial?: boolean
}

const wipe = {
  hidden: { clipPath: 'inset(0% 100% 0% 0%)' },
  visible: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.15, ease: [0.16, 1, 0.3, 1] as const } },
}

const content = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.5 } },
}

const rise = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
}

const lineIn = {
  hidden: { y: '110%' },
  visible: { y: '0%', transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
}

/** A working clock face set to the visitor's local time. */
function LiveDial() {
  const reduce = useReducedMotion() ?? false
  const [angles, setAngles] = useState({ hour: 0, minute: 0, second: 0 })

  useEffect(() => {
    const place = () => {
      const now = new Date()
      const seconds = now.getSeconds() + now.getMilliseconds() / 1000
      const minutes = now.getMinutes() + seconds / 60
      const hours = (now.getHours() % 12) + minutes / 60
      setAngles({ hour: hours * 30, minute: minutes * 6, second: seconds * 6 })
    }

    place()
    const timer = window.setInterval(place, reduce ? 30000 : 50)
    return () => window.clearInterval(timer)
  }, [reduce])

  return (
    <div className="aurum-craft__dial" aria-hidden="true">
      <div className="aurum-dial">
        <div className="aurum-dial__ring" />
        <div className="aurum-dial__ring aurum-dial__ring--inner" />

        {Array.from({ length: 12 }, (_, index) => (
          <div key={index} className="aurum-dial__tick" style={{ transform: `rotate(${index * 30}deg)` }}>
            <span data-major={index % 3 === 0 ? 'true' : undefined} />
          </div>
        ))}

        <div className="aurum-dial__face" />

        <span className="aurum-dial__mark">
          <AurumMark size={32} />
        </span>

        <span
          className="aurum-dial__hand aurum-dial__hand--hour"
          style={{ transform: `translateX(-50%) rotate(${angles.hour}deg)` }}
        />
        <span
          className="aurum-dial__hand aurum-dial__hand--minute"
          style={{ transform: `translateX(-50%) rotate(${angles.minute}deg)` }}
        />
        <span
          className="aurum-dial__hand aurum-dial__hand--second"
          style={{ transform: `translateX(-50%) rotate(${angles.second}deg)` }}
        />

        <span className="aurum-dial__pin">
          <span />
        </span>
      </div>
    </div>
  )
}

/**
 * The craftsmanship panel: solid gold on one side, a dark live dial on the
 * other. The panel wipes open from its leading edge and the copy arrives line
 * by line; the dial keeps real local time.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function Craftsmanship(props: CraftsmanshipProps) {
  useAurumStyles()

  const {
    titleLine1 = 'The Art of',
    titleLine2 = 'Movement',
    body = 'Every AURUM movement is born from {count} hours of hand-finishing. Each component is beveled, polished, and decorated by craftsmen who have spent decades mastering their art. This is not manufacturing — this is watchmaking.',
    count = 400,
    ctaLabel = 'Discover craftsmanship',
    ctaHref = '#craftsmanship',
    showDial = true,
  } = props

  const reduce = useReducedMotion() ?? false
  const { ref: sectionRef, inView } = useInView<HTMLElement>(0.25)
  const counted = useCountUp(count, { duration: 1.5, delay: 0.9, active: inView })

  const [before, after] = body.split('{count}')

  return (
    <section
      ref={sectionRef}
      id="aurum-craftsmanship"
      className="aurum-root aurum-craft"
      style={themeVars(props)}
      aria-labelledby="aurum-craftsmanship-heading"
    >
      <div className={`aurum-craft__inner${showDial ? '' : ' aurum-craft--solo'}`}>
        <motion.div
          className="aurum-craft__panel"
          variants={wipe}
          initial={reduce ? false : 'hidden'}
          animate={reduce || inView ? 'visible' : 'hidden'}
        >
          <motion.div
            variants={content}
            initial={reduce ? false : 'hidden'}
            animate={reduce || inView ? 'visible' : 'hidden'}
            style={{ maxWidth: '39rem' }}
          >
            <h2 id="aurum-craftsmanship-heading" className="aurum-craft__title">
              <span style={{ display: 'block', overflow: 'hidden' }}>
                <motion.span variants={lineIn} style={{ display: 'block' }}>
                  {titleLine1}
                </motion.span>
              </span>
              <span style={{ display: 'block', overflow: 'hidden' }}>
                <motion.span variants={lineIn} style={{ display: 'block', fontStyle: 'italic' }}>
                  {titleLine2}
                </motion.span>
              </span>
            </h2>

            <motion.p className="aurum-craft__body" variants={rise}>
              {before}
              <span className="aurum-craft__count">{formatNumber(counted)}</span>
              {after ?? ''}
            </motion.p>

            <motion.div className="aurum-craft__cta" variants={rise}>
              <a className="aurum-btn aurum-craft__btn" href={ctaHref}>
                <span>{ctaLabel}</span>
                <Arrow />
              </a>
            </motion.div>
          </motion.div>
        </motion.div>

        {showDial && <LiveDial />}
      </div>
    </section>
  )
}

Craftsmanship.defaultProps = {
  titleLine1: 'The Art of',
  titleLine2: 'Movement',
  body: 'Every AURUM movement is born from {count} hours of hand-finishing. Each component is beveled, polished, and decorated by craftsmen who have spent decades mastering their art. This is not manufacturing — this is watchmaking.',
  count: 400,
  ctaLabel: 'Discover craftsmanship',
  ctaHref: '#craftsmanship',
  showDial: true,
}

addPropertyControls(Craftsmanship, {
  titleLine1: { type: ControlType.String, title: 'Title line 1', defaultValue: 'The Art of' },
  titleLine2: { type: ControlType.String, title: 'Title line 2', defaultValue: 'Movement' },
  body: {
    type: ControlType.String,
    title: 'Body',
    displayTextArea: true,
    description: 'Use {count} where the animated number should appear.',
    defaultValue:
      'Every AURUM movement is born from {count} hours of hand-finishing. Each component is beveled, polished, and decorated by craftsmen who have spent decades mastering their art. This is not manufacturing — this is watchmaking.',
  },
  count: { type: ControlType.Number, title: 'Count to', defaultValue: 400, min: 0, step: 1 },
  ctaLabel: { type: ControlType.String, title: 'CTA label', defaultValue: 'Discover craftsmanship' },
  ctaHref: { type: ControlType.String, title: 'CTA link', defaultValue: '#craftsmanship' },
  showDial: { type: ControlType.Boolean, title: 'Show dial', defaultValue: true },
  ...themeControls,
})
