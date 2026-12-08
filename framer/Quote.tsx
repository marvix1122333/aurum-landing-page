import { addPropertyControls, ControlType } from 'framer'
import { motion, useReducedMotion } from 'framer-motion'
import { themeControls, themeVars, useAurumStyles, useInView } from './kit.tsx'
import type { ThemeProps } from './kit.tsx'

type QuoteProps = ThemeProps & {
  quote?: string
  attribution?: string
  title?: string
  showGlyph?: boolean
}

/**
 * The master watchmaker's quote. The section enters, then each word lifts from
 * 20% to full opacity in reading order; the attribution rules draw outward
 * from the name.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function Quote(props: QuoteProps) {
  useAurumStyles()

  const {
    quote = 'Time is the only true luxury. AURUM simply makes it visible — in the most extraordinary way.',
    attribution = 'Jean-Pierre Favre · Master watchmaker',
    title = 'A word from the atelier',
    showGlyph = true,
  } = props

  const reduce = useReducedMotion() ?? false
  const { ref, inView } = useInView<HTMLParagraphElement>(0.4)
  const words = quote.split(' ')

  return (
    <section
      className="aurum-root aurum-quote aurum-section--top-rule"
      style={themeVars(props)}
      aria-labelledby="aurum-quote-heading"
    >
      <div className="aurum-container">
        <div className="aurum-quote__inner">
          {showGlyph && (
            <motion.span
              aria-hidden="true"
              className="aurum-quote__glyph"
              initial={reduce ? false : { opacity: 0, x: -56 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              “
            </motion.span>
          )}

          <h2 id="aurum-quote-heading" className="aurum-sr-only">
            {title}
          </h2>

          <blockquote style={{ margin: 0 }}>
            <p className="aurum-sr-only">{quote}</p>

            <p
              ref={ref}
              aria-hidden="true"
              className="aurum-quote__text"
              data-visible={inView ? 'true' : 'false'}
            >
              {words.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="aurum-quote__word"
                  style={{ transitionDelay: `${index * 45}ms` }}
                >
                  {word}
                  {index < words.length - 1 ? ' ' : ''}
                </span>
              ))}
            </p>

            <footer className="aurum-quote__footer">
              <cite className="aurum-quote__cite">{attribution}</cite>
            </footer>
          </blockquote>
        </div>
      </div>
    </section>
  )
}

Quote.defaultProps = {
  quote: 'Time is the only true luxury. AURUM simply makes it visible — in the most extraordinary way.',
  attribution: 'Jean-Pierre Favre · Master watchmaker',
  title: 'A word from the atelier',
  showGlyph: true,
}

addPropertyControls(Quote, {
  quote: {
    type: ControlType.String,
    title: 'Quote',
    displayTextArea: true,
    defaultValue: 'Time is the only true luxury. AURUM simply makes it visible — in the most extraordinary way.',
  },
  attribution: {
    type: ControlType.String,
    title: 'Attribution',
    defaultValue: 'Jean-Pierre Favre · Master watchmaker',
  },
  title: { type: ControlType.String, title: 'Screen-reader title', defaultValue: 'A word from the atelier' },
  showGlyph: { type: ControlType.Boolean, title: 'Show glyph', defaultValue: true },
  ...themeControls,
})
