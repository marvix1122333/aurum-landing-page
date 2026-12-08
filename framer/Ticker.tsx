import { addPropertyControls, ControlType } from 'framer'
import { imageSrc, themeControls, themeVars, useAurumStyles } from './kit.tsx'
import type { CSSVars, ImageValue, ThemeProps } from './kit.tsx'

type TickerProps = ThemeProps & {
  items?: string[]
  speed?: number
  showGlyph?: boolean
  glyph?: ImageValue
  pauseOnHover?: boolean
}

function WatchGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="aurum-ticker__glyph">
      <circle cx="12" cy="12" r="6.2" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" />
      <path d="M12 8.2V12l2.6 1.6M9.4 2.6h5.2M9.4 21.4h5.2" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  )
}

/**
 * The specification marquee. Two identical groups scroll past each other on a
 * single CSS transform, so the loop is seamless at any width. Hovering pauses
 * it unless the option is switched off.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function Ticker(props: TickerProps) {
  useAurumStyles()

  const {
    items = ['Perpetual Movement', 'Water Resistant 300M', 'Since 1952', 'Swiss Made'],
    speed = 40,
    showGlyph = true,
    glyph,
    pauseOnHover = true,
  } = props

  const glyphSrc = imageSrc(glyph)
  const list = items.length > 0 ? items : ['']
  const vars: CSSVars = {
    ...themeVars(props),
    '--aurum-speed': `${Math.max(6, speed)}s`,
  }

  return (
    <section
      className={`aurum-root aurum-ticker${pauseOnHover ? '' : ' aurum-ticker--free'}`}
      style={vars}
      aria-label="AURUM specifications"
    >
      <div className="aurum-ticker__viewport">
        <div className="aurum-ticker__track">
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className="aurum-ticker__group"
              aria-hidden={copy === 1 ? true : undefined}
            >
              {list.map((item, index) => (
                <div key={`${item}-${index}`} className="aurum-ticker__item">
                  <span>{item}</span>
                  {showGlyph &&
                    (glyphSrc ? <img src={glyphSrc} alt="" className="aurum-ticker__glyph" /> : <WatchGlyph />)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

Ticker.defaultProps = {
  items: ['Perpetual Movement', 'Water Resistant 300M', 'Since 1952', 'Swiss Made'],
  speed: 40,
  showGlyph: true,
  pauseOnHover: true,
}

addPropertyControls(Ticker, {
  items: {
    type: ControlType.Array,
    title: 'Items',
    control: { type: ControlType.String, defaultValue: 'Swiss Made' },
    defaultValue: ['Perpetual Movement', 'Water Resistant 300M', 'Since 1952', 'Swiss Made'],
  },
  speed: {
    type: ControlType.Number,
    title: 'Loop (seconds)',
    defaultValue: 40,
    min: 6,
    max: 180,
    step: 1,
    unit: 's',
  },
  showGlyph: { type: ControlType.Boolean, title: 'Glyph', defaultValue: true },
  glyph: {
    type: ControlType.ResponsiveImage,
    title: 'Glyph image',
    description: 'Optional — the drawn glyph is used when empty.',
  },
  pauseOnHover: { type: ControlType.Boolean, title: 'Pause on hover', defaultValue: true },
  ...themeControls,
})
