import { addPropertyControls, ControlType } from 'framer'
import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react'
import {
  Arrow,
  pieceControl,
  PieceCard,
  themeControls,
  themeVars,
  useAurumStyles,
  useReducedMotion,
} from './kit.tsx'
import type { Piece, ThemeProps } from './kit.tsx'

type CollectionRowProps = ThemeProps & {
  eyebrow?: string
  note?: string
  pieces?: Piece[]
  showProgress?: boolean
  showArrows?: boolean
}

const defaultPieces: Piece[] = [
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
    name: 'Diamond-Set Steel Date',
    ref: 'RX-004',
    material: 'Diamond-Set Steel',
    price: 'CHF 38,500',
    group: 'Diamond-set',
    href: '/watch/diamond-steel-date',
  },
  {
    brand: 'Rolex',
    name: 'Diamond-Set Steel Blue Wave',
    ref: 'RX-003',
    material: 'Diamond-Set Steel',
    price: 'CHF 32,000',
    originalPrice: 'CHF 39,000',
    badge: 'Private offer',
    group: 'Diamond-set',
    href: '/watch/diamond-steel-blue-wave',
  },
  {
    brand: 'AURUM',
    name: 'Rose Gold Speckled-Dial Subdial',
    ref: 'AU-003',
    material: '18k Rose Gold',
    price: 'CHF 18,400',
    group: 'Solid gold',
    href: '/watch/rose-gold-speckled-subdial',
  },
]

/**
 * The horizontal "Our Collection" rail. Touch visitors swipe; mouse visitors
 * can drag, use the arrows or scroll the track. A hairline progress bar tracks
 * the row, and a drag that ends on a card never opens that card.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function CollectionRow(props: CollectionRowProps) {
  useAurumStyles()

  const {
    eyebrow = 'Our Collection',
    note = 'Limited Edition',
    pieces = defaultPieces,
    showProgress = true,
    showArrows = true,
  } = props

  const reduce = useReducedMotion()
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: false })
  const suppressClick = useRef(false)

  const [progress, setProgress] = useState(0)
  const [ratio, setRatio] = useState(1)
  const [atStart, setAtStart] = useState(true)
  const [atEnd, setAtEnd] = useState(false)
  const [dragging, setDragging] = useState(false)

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const update = () => {
      const max = viewport.scrollWidth - viewport.clientWidth
      const visible = viewport.scrollWidth > 0 ? viewport.clientWidth / viewport.scrollWidth : 1
      setProgress(max > 0 ? viewport.scrollLeft / max : 0)
      setRatio(Math.min(1, Math.max(0.05, visible)))
      setAtStart(viewport.scrollLeft <= 1)
      setAtEnd(viewport.scrollLeft >= max - 1)
    }

    update()
    viewport.addEventListener('scroll', update, { passive: true })
    const observer = new ResizeObserver(update)
    observer.observe(viewport)

    return () => {
      viewport.removeEventListener('scroll', update)
      observer.disconnect()
    }
  }, [])

  function scrollByCard(direction: 1 | -1) {
    const viewport = viewportRef.current
    if (!viewport) return
    const card = viewport.querySelector<HTMLElement>('[data-card]')
    const gap = Number.parseFloat(getComputedStyle(viewport).columnGap) || 0
    const step = (card?.offsetWidth || viewport.clientWidth * 0.8) + gap
    viewport.scrollBy({ left: step * direction, behavior: reduce ? 'auto' : 'smooth' })
  }

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === 'touch') return
    const viewport = viewportRef.current
    if (!viewport) return
    drag.current = {
      active: true,
      startX: event.clientX,
      startScroll: viewport.scrollLeft,
      moved: false,
    }
    viewport.setPointerCapture(event.pointerId)
    setDragging(true)
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    const state = drag.current
    if (!state.active) return
    const viewport = viewportRef.current
    if (!viewport) return
    viewport.scrollLeft = state.startScroll - (event.clientX - state.startX)
    if (Math.abs(event.clientX - state.startX) > 6) state.moved = true
  }

  function handlePointerUp(event: ReactPointerEvent<HTMLDivElement>) {
    const state = drag.current
    if (!state.active) return
    state.active = false
    setDragging(false)
    const viewport = viewportRef.current
    if (viewport?.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId)
    }
    if (state.moved) suppressClick.current = true
  }

  function handleClickCapture(event: ReactMouseEvent<HTMLDivElement>) {
    if (!suppressClick.current) return
    event.preventDefault()
    event.stopPropagation()
    suppressClick.current = false
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    if (event.target !== event.currentTarget) return
    event.preventDefault()
    scrollByCard(event.key === 'ArrowRight' ? 1 : -1)
  }

  const indicatorWidth = `${ratio * 100}%`
  const indicatorX = ratio > 0 ? `${((progress * (1 - ratio)) / ratio) * 100}%` : '0%'

  return (
    <section
      className="aurum-root aurum-section"
      style={{ ...themeVars(props), paddingBlock: 'clamp(4rem, 6.95cqw, 7.5rem) clamp(2rem, 3.82cqw, 4.125rem)' }}
      aria-labelledby="aurum-collection-title"
    >
      <div className="aurum-container" style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '1.5rem', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: 'clamp(0.75rem, 1.45cqw, 1.55rem)' }}>
          <h2 id="aurum-collection-title" className="aurum-eyebrow" style={{ margin: 0 }}>
            {eyebrow}
          </h2>
          <p style={{ fontSize: 'clamp(0.75rem, 0.95cqw, 0.9375rem)', letterSpacing: '0.02em', color: 'var(--aurum-muted)' }}>
            {note}
          </p>
        </div>

        {showArrows && (
          <div className="aurum-rail__arrows">
            <button
              type="button"
              className="aurum-rail__arrow aurum-rail__arrow--prev"
              aria-label="Previous pieces"
              aria-disabled={atStart}
              onClick={() => scrollByCard(-1)}
            >
              <Arrow />
            </button>
            <button
              type="button"
              className="aurum-rail__arrow"
              aria-label="Next pieces"
              aria-disabled={atEnd}
              onClick={() => scrollByCard(1)}
            >
              <Arrow />
            </button>
          </div>
        )}
      </div>

      <div
        ref={viewportRef}
        className="aurum-rail"
        role="region"
        aria-label="Collection pieces — drag, scroll sideways or use the arrow keys"
        tabIndex={0}
        data-dragging={dragging}
        style={{
          marginTop: 'clamp(2rem, 3.24cqw, 3.5rem)',
          paddingInline: 'max(var(--aurum-gutter), calc((100% - var(--aurum-max)) / 2))',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onClickCapture={handleClickCapture}
        onDragStart={(event) => event.preventDefault()}
        onKeyDown={handleKeyDown}
      >
        {pieces.map((piece, index) => (
          <PieceCard
            key={`${piece.name}-${index}`}
            piece={piece}
            variant="row"
            number={String(index + 1).padStart(2, '0')}
          />
        ))}
      </div>

      {showProgress && (
        <div className="aurum-container" style={{ marginTop: 'clamp(2rem, 2.78cqw, 3rem)' }} aria-hidden="true">
          <div className="aurum-rail__progress">
            <span style={{ width: indicatorWidth, transform: `translateX(${indicatorX})` }} />
          </div>
        </div>
      )}
    </section>
  )
}

CollectionRow.defaultProps = {
  eyebrow: 'Our Collection',
  note: 'Limited Edition',
  pieces: defaultPieces,
  showProgress: true,
  showArrows: true,
}

addPropertyControls(CollectionRow, {
  eyebrow: { type: ControlType.String, title: 'Eyebrow', defaultValue: 'Our Collection' },
  note: { type: ControlType.String, title: 'Note', defaultValue: 'Limited Edition' },
  pieces: {
    type: ControlType.Array,
    title: 'Pieces',
    maxCount: 12,
    control: { type: ControlType.Object, controls: pieceControl },
    defaultValue: defaultPieces,
  },
  showProgress: { type: ControlType.Boolean, title: 'Progress bar', defaultValue: true },
  showArrows: { type: ControlType.Boolean, title: 'Arrows', defaultValue: true },
  ...themeControls,
})
