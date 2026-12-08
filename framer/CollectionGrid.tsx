import { addPropertyControls, ControlType } from 'framer'
import { motion, useReducedMotion } from 'framer-motion'
import { useMemo, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import {
  Arrow,
  AurumMark,
  pieceControl,
  PieceCard,
  themeControls,
  themeVars,
  useAurumStyles,
} from './kit.tsx'
import type { Piece, ThemeProps } from './kit.tsx'

type ClosingCard = {
  eyebrow?: string
  title?: string
  accent?: string
  body?: string
  meta?: string
  href?: string
}

type CollectionGridProps = ThemeProps & {
  eyebrow?: string
  title?: string
  tabs?: string[]
  pieces?: Piece[]
  closing?: ClosingCard
  ctaLabel?: string
  showFilters?: boolean
}

const defaultPieces: Piece[] = [
  {
    brand: 'AURUM',
    name: 'Rose Gold Black-Dial Minimalist',
    ref: 'AU-001',
    material: '18k Rose Gold',
    price: 'CHF 14,200',
    originalPrice: 'CHF 16,800',
    badge: 'Private offer',
    group: 'Solid gold',
    href: '/watch/rose-gold-black-dial-minimalist',
  },
  {
    brand: 'Rolex',
    name: 'Diamond-Set Gold Roman Date',
    ref: 'RX-005',
    material: 'Diamond-Set Gold & Steel',
    price: 'CHF 48,000',
    group: 'Diamond-set',
    href: '/watch/diamond-gold-roman-date',
  },
  {
    brand: 'Rolex',
    name: 'Black Ceramic Diver',
    ref: 'RX-001',
    material: 'Black Ceramic & Steel',
    price: 'CHF 6,900',
    originalPrice: 'CHF 8,000',
    badge: 'Private offer',
    group: 'Steel & ceramic',
    href: '/watch/black-ceramic-diver',
  },
  {
    brand: 'AURUM',
    name: 'Rose Gold Black-Dial Leather',
    ref: 'AU-002',
    material: '18k Rose Gold',
    price: 'CHF 8,400',
    group: 'Solid gold',
    href: '/watch/rose-gold-black-dial-leather',
  },
  {
    brand: 'Rolex',
    name: 'Black Gold Anti-Magnetic',
    ref: 'RX-002',
    material: 'Black PVD Steel & 18k Gold',
    price: 'CHF 7,900',
    group: 'Gold & steel',
    href: '/watch/black-gold-anti-magnetic',
  },
]

const defaultTabs = ['All', 'Steel & ceramic', 'Gold & steel', 'Solid gold', 'Diamond-set']

/**
 * "2026 Collection" — a filterable grid of featured pieces plus a closing tile
 * that leads to the full catalogue. The tabs are a real tablist: arrows, Home
 * and End move between them without leaving the keyboard.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function CollectionGrid(props: CollectionGridProps) {
  useAurumStyles()

  const {
    eyebrow = '2026 Collection',
    title = '2026 Collection',
    tabs = defaultTabs,
    pieces = defaultPieces,
    closing = {
      eyebrow: 'The full catalogue',
      title: 'Every piece,',
      accent: 'one house.',
      body: 'Both houses, every material, and what is currently on offer.',
      meta: '9 references',
      href: '/collection',
    },
    ctaLabel = 'View piece',
    showFilters = true,
  } = props

  const reduce = useReducedMotion() ?? false
  const [group, setGroup] = useState(tabs[0] || 'All')
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([])
  const panelId = 'aurum-editions-panel'

  const visible = useMemo(
    () => (group === tabs[0] ? pieces : pieces.filter((piece) => piece.group === group)),
    [group, pieces, tabs],
  )

  const wide = visible.length % 3 === 1

  function handleTabKeys(event: KeyboardEvent<HTMLDivElement>) {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const index = tabs.indexOf(group)
    let next = index
    if (event.key === 'ArrowRight') next = (index + 1) % tabs.length
    if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length
    if (event.key === 'Home') next = 0
    if (event.key === 'End') next = tabs.length - 1
    setGroup(tabs[next])
    tabRefs.current[next]?.focus()
  }

  return (
    <section
      className="aurum-root aurum-section"
      style={{ ...themeVars(props), paddingBlock: 'clamp(4.5rem, 9cqw, 9.75rem) clamp(4rem, 7cqw, 7.5rem)' }}
      aria-labelledby="aurum-editions-heading"
    >
      <div
        aria-hidden="true"
        className="aurum-section__glow"
        style={{
          background:
            'radial-gradient(55% 45% at 0% 100%, color-mix(in srgb, var(--aurum-glow) 14%, transparent), transparent 72%)',
        }}
      />

      <div className="aurum-container" style={{ position: 'relative' }}>
        <h2 id="aurum-editions-heading" className="aurum-sr-only">
          {title}
        </h2>

        <div className="aurum-heading-row">
          <p className="aurum-eyebrow" style={{ margin: 0 }}>
            {eyebrow}
          </p>

          {showFilters && (
            <div
              role="tablist"
              aria-label="Filter the collection by material"
              className="aurum-tabs"
              onKeyDown={handleTabKeys}
            >
              {tabs.map((option, index) => {
                const active = option === group
                return (
                  <button
                    key={option}
                    ref={(node) => {
                      tabRefs.current[index] = node
                    }}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    aria-controls={panelId}
                    tabIndex={active ? 0 : -1}
                    data-active={active}
                    className="aurum-tab"
                    onClick={() => setGroup(option)}
                  >
                    {option}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        <motion.div
          key={group}
          id={panelId}
          role="tabpanel"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="aurum-grid"
        >
          {visible.map((piece) => (
            <PieceCard key={piece.name} piece={piece} variant="compact" ctaLabel={ctaLabel} />
          ))}

          <a
            className={`aurum-grid__tile${wide ? ' aurum-grid__tile--wide' : ''}`}
            href={closing.href || '#'}
          >
            <span aria-hidden="true" className="aurum-grid__tile-glow" />
            <span aria-hidden="true" className="aurum-grid__tile-glyph">
              <AurumMark size={176} />
            </span>

            <span className="aurum-grid__tile-top">
              <span className="aurum-grid__tile-eyebrow">{closing.eyebrow || 'The full catalogue'}</span>
              <span className="aurum-grid__tile-arrow">
                <Arrow />
              </span>
            </span>

            <span className="aurum-grid__tile-body">
              <span className="aurum-grid__tile-title">
                {closing.title || 'Every piece,'}
                <br />
                <span>{closing.accent || 'one house.'}</span>
              </span>
              <span className="aurum-grid__tile-copy">{closing.body}</span>
              <span className="aurum-grid__tile-meta">
                {closing.meta}
                <Arrow />
              </span>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

CollectionGrid.defaultProps = {
  eyebrow: '2026 Collection',
  title: '2026 Collection',
  tabs: defaultTabs,
  pieces: defaultPieces,
  closing: {
    eyebrow: 'The full catalogue',
    title: 'Every piece,',
    accent: 'one house.',
    body: 'Both houses, every material, and what is currently on offer.',
    meta: '9 references',
    href: '/collection',
  },
  ctaLabel: 'View piece',
  showFilters: true,
}

addPropertyControls(CollectionGrid, {
  eyebrow: { type: ControlType.String, title: 'Eyebrow', defaultValue: '2026 Collection' },
  title: { type: ControlType.String, title: 'Screen-reader title', defaultValue: '2026 Collection' },
  tabs: {
    type: ControlType.Array,
    title: 'Filters',
    maxCount: 8,
    control: { type: ControlType.String, defaultValue: 'Solid gold' },
    defaultValue: defaultTabs,
  },
  pieces: {
    type: ControlType.Array,
    title: 'Pieces',
    maxCount: 12,
    control: { type: ControlType.Object, controls: pieceControl },
    defaultValue: defaultPieces,
  },
  closing: {
    type: ControlType.Object,
    title: 'Closing tile',
    controls: {
      eyebrow: { type: ControlType.String, title: 'Eyebrow', defaultValue: 'The full catalogue' },
      title: { type: ControlType.String, title: 'Title line 1', defaultValue: 'Every piece,' },
      accent: { type: ControlType.String, title: 'Title line 2', defaultValue: 'one house.' },
      body: { type: ControlType.String, title: 'Body', defaultValue: 'Both houses, every material, and what is currently on offer.' },
      meta: { type: ControlType.String, title: 'Meta', defaultValue: '9 references' },
      href: { type: ControlType.String, title: 'Link', defaultValue: '/collection' },
    },
  },
  ctaLabel: { type: ControlType.String, title: 'Card CTA', defaultValue: 'View piece' },
  showFilters: { type: ControlType.Boolean, title: 'Show filters', defaultValue: true },
  ...themeControls,
})
