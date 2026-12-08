import { addPropertyControls, ControlType } from 'framer'
import { useEffect, useState } from 'react'
import {
  Arrow,
  imageAlt,
  imageSrc,
  imageSrcSet,
  themeControls,
  themeVars,
  useAurumStyles,
  WatchDial,
} from './kit.tsx'
import type { ImageValue, ThemeProps } from './kit.tsx'

type Crumb = { label?: string; href?: string }
type GalleryView = { image?: ImageValue; label?: string; alt?: string }
type Spec = { label?: string; value?: string }

type ProductHeroProps = ThemeProps & {
  crumbs?: Crumb[]
  current?: string
  eyebrow?: string
  name?: string
  tagline?: string
  reference?: string
  price?: string
  originalPrice?: string
  offerLabel?: string
  offerNote?: string
  offerEnds?: string
  description?: string
  highlights?: string[]
  specs?: Spec[]
  images?: GalleryView[]
  primaryLabel?: string
  primaryHref?: string
  secondaryLabel?: string
  secondaryHref?: string
  note?: string
  detailsTitle?: string
  specsTitle?: string
}

const defaultHighlights = [
  '18k rose gold case',
  'Black dial with rose gold hands',
  'Black Milanese mesh bracelet',
]

const defaultSpecs: Spec[] = [
  { label: 'Case', value: '40 mm · 18k rose gold' },
  { label: 'Movement', value: 'Hand-wound · Geneva-striped' },
  { label: 'Water resistance', value: '30 m' },
  { label: 'Power reserve', value: '60 hours' },
]

/**
 * The product page hero: breadcrumb, gallery with thumbnails and a full-screen
 * viewer, then the piece's name, price, offer, highlights and actions. Every
 * image is an optional ResponsiveImage control; empty frames show the drawn
 * dial instead.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function ProductHero(props: ProductHeroProps) {
  useAurumStyles()

  const {
    crumbs = [
      { label: 'Home', href: '/' },
      { label: 'Collection', href: '/collection' },
    ],
    current = 'Rose Gold Black-Dial Minimalist',
    eyebrow = 'AURUM',
    name = 'Rose Gold Black-Dial Minimalist',
    tagline = 'Nothing but the hour.',
    reference = 'AU-001',
    price = 'CHF 14,200',
    originalPrice = 'CHF 16,800',
    offerLabel = 'Private offer',
    offerNote = 'Price held for private clients',
    offerEnds = 'Ends 14 February 2027',
    description = 'A slim rose gold case, a black dial and a black mesh bracelet. The three hands are the only interruption.',
    highlights = defaultHighlights,
    specs = defaultSpecs,
    images = [],
    primaryLabel = 'Acquire this piece',
    primaryHref = '/watch/rose-gold-black-dial-minimalist/order',
    secondaryLabel = 'Request a private viewing',
    secondaryHref = 'mailto:concierge@aurum.example',
    note = 'Complimentary insured delivery · 5-year international warranty',
    detailsTitle = 'The details',
    specsTitle = 'Specifications',
  } = props

  const [active, setActive] = useState(0)
  const [zoom, setZoom] = useState(false)

  const views = images.length > 0 ? images : [{} as GalleryView]
  const index = Math.min(active, views.length - 1)
  const view = views[index]
  const viewSrc = imageSrc(view.image)
  const viewAlt = imageAlt(view.image, view.alt || `${name} — ${view.label || 'view'}`)

  useEffect(() => {
    if (!zoom) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setZoom(false)
    }
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      document.removeEventListener('keydown', onKey)
    }
  }, [zoom])

  return (
    <section className="aurum-root aurum-product" style={themeVars(props)} aria-labelledby="aurum-product-title">
      <div className="aurum-container">
        <nav className="aurum-product__crumb" aria-label="Breadcrumb">
          {crumbs.map((crumb, crumbIndex) => (
            <span key={`${crumb.label}-${crumbIndex}`} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem' }}>
              <a href={crumb.href || '#'}>{crumb.label}</a>
              <span aria-hidden="true">/</span>
            </span>
          ))}
          <span aria-current="page" style={{ color: 'var(--aurum-muted)' }}>
            {current}
          </span>
        </nav>

        <div className="aurum-product__grid">
          <div className="aurum-gallery">
            <div className="aurum-gallery__rail" role="group" aria-label="Product views">
              {views.map((item, itemIndex) => {
                const thumb = imageSrc(item.image)
                return (
                  <button
                    key={`${item.label}-${itemIndex}`}
                    type="button"
                    className="aurum-gallery__thumb"
                    data-active={itemIndex === index}
                    aria-label={item.label || `View ${itemIndex + 1}`}
                    aria-pressed={itemIndex === index}
                    onClick={() => setActive(itemIndex)}
                  >
                    {thumb ? <img src={thumb} alt="" /> : <WatchDial label={item.label || 'AURUM'} />}
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              className="aurum-gallery__main"
              onClick={() => viewSrc && setZoom(true)}
              aria-label={`Open ${view.label || 'product'} view full screen`}
              style={{ padding: 0, width: '100%', textAlign: 'left' }}
            >
              {viewSrc ? <img src={viewSrc} srcSet={imageSrcSet(view.image)} alt={viewAlt} /> : <WatchDial label="AURUM" />}
              {view.label && <span className="aurum-gallery__label">{view.label}</span>}
              {viewSrc && (
                <span aria-hidden="true" className="aurum-gallery__zoom">
                  <svg viewBox="0 0 24 24" fill="none" style={{ width: '1rem', height: '1rem' }}>
                    <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="1.3" />
                    <path d="M15.5 15.5 21 21M10.5 7.5v6M7.5 10.5h6" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                </span>
              )}
            </button>
          </div>

          <div>
            <p className="aurum-product__eyebrow">{eyebrow}</p>
            <h1 id="aurum-product-title" className="aurum-product__name">
              {name}
            </h1>
            <p className="aurum-product__tagline">{tagline}</p>

            <div className="aurum-product__meta">
              <span className="aurum-product__ref">REF. {reference}</span>
              <span className="aurum-product__price">{price}</span>
            </div>

            {originalPrice && (
              <div className="aurum-offer">
                <div className="aurum-offer__top">
                  <span className="aurum-offer__label">{offerLabel}</span>
                  <span className="aurum-offer__price">
                    {price}
                    <s className="aurum-offer__was">{originalPrice}</s>
                  </span>
                </div>
                <div className="aurum-offer__foot">
                  <span>{offerNote}</span>
                  <span>{offerEnds}</span>
                </div>
              </div>
            )}

            <p className="aurum-product__desc">{description}</p>

            <ul className="aurum-product__highlights">
              {highlights.map((highlight, highlightIndex) => (
                <li key={`${highlight}-${highlightIndex}`} className="aurum-product__highlight">
                  {highlight}
                </li>
              ))}
            </ul>

            <div className="aurum-product__actions">
              <a className="aurum-btn aurum-btn--gold" href={primaryHref}>
                <span>{primaryLabel}</span>
                <Arrow />
              </a>
              {secondaryLabel && (
                <a className="aurum-btn aurum-btn--bare" href={secondaryHref}>
                  {secondaryLabel}
                </a>
              )}
            </div>

            {note && <p className="aurum-product__note">{note}</p>}

            <div className="aurum-product__accordions">
              <details className="aurum-accordion" open>
                <summary>{detailsTitle}</summary>
                <div className="aurum-accordion__body">
                  <p>{description}</p>
                </div>
              </details>

              <details className="aurum-accordion">
                <summary>{specsTitle}</summary>
                <div className="aurum-accordion__body">
                  <dl>
                    {specs.map((spec, specIndex) => (
                      <div key={`${spec.label}-${specIndex}`} className="aurum-spec">
                        <dt>{spec.label}</dt>
                        <dd>{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </details>
            </div>
          </div>
        </div>
      </div>

      {zoom && viewSrc && (
        <div className="aurum-lightbox" role="dialog" aria-modal="true" aria-label={`${name} — ${view.label || 'view'}`}>
          <img src={viewSrc} srcSet={imageSrcSet(view.image)} alt={viewAlt} />
          <button type="button" className="aurum-lightbox__close" onClick={() => setZoom(false)} aria-label="Close">
            ×
          </button>
        </div>
      )}
    </section>
  )
}

ProductHero.defaultProps = {
  crumbs: [
    { label: 'Home', href: '/' },
    { label: 'Collection', href: '/collection' },
  ],
  current: 'Rose Gold Black-Dial Minimalist',
  eyebrow: 'AURUM',
  name: 'Rose Gold Black-Dial Minimalist',
  tagline: 'Nothing but the hour.',
  reference: 'AU-001',
  price: 'CHF 14,200',
  originalPrice: 'CHF 16,800',
  offerLabel: 'Private offer',
  offerNote: 'Price held for private clients',
  offerEnds: 'Ends 14 February 2027',
  description: 'A slim rose gold case, a black dial and a black mesh bracelet. The three hands are the only interruption.',
  highlights: defaultHighlights,
  specs: defaultSpecs,
  images: [],
  primaryLabel: 'Acquire this piece',
  primaryHref: '/watch/rose-gold-black-dial-minimalist/order',
  secondaryLabel: 'Request a private viewing',
  secondaryHref: 'mailto:concierge@aurum.example',
  note: 'Complimentary insured delivery · 5-year international warranty',
  detailsTitle: 'The details',
  specsTitle: 'Specifications',
}

addPropertyControls(ProductHero, {
  crumbs: {
    type: ControlType.Array,
    title: 'Breadcrumb',
    maxCount: 4,
    control: {
      type: ControlType.Object,
      controls: {
        label: { type: ControlType.String, title: 'Label', defaultValue: 'Collection' },
        href: { type: ControlType.String, title: 'Link', defaultValue: '/collection' },
      },
    },
    defaultValue: [
      { label: 'Home', href: '/' },
      { label: 'Collection', href: '/collection' },
    ],
  },
  current: { type: ControlType.String, title: 'Current page', defaultValue: 'Rose Gold Black-Dial Minimalist' },
  eyebrow: { type: ControlType.String, title: 'Brand', defaultValue: 'AURUM' },
  name: { type: ControlType.String, title: 'Name', defaultValue: 'Rose Gold Black-Dial Minimalist' },
  tagline: { type: ControlType.String, title: 'Tagline', defaultValue: 'Nothing but the hour.' },
  reference: { type: ControlType.String, title: 'Reference', defaultValue: 'AU-001' },
  price: { type: ControlType.String, title: 'Price', defaultValue: 'CHF 14,200' },
  originalPrice: { type: ControlType.String, title: 'Was price', defaultValue: 'CHF 16,800' },
  offerLabel: { type: ControlType.String, title: 'Offer label', defaultValue: 'Private offer' },
  offerNote: { type: ControlType.String, title: 'Offer note', defaultValue: 'Price held for private clients' },
  offerEnds: { type: ControlType.String, title: 'Offer expiry', defaultValue: 'Ends 14 February 2027' },
  description: {
    type: ControlType.String,
    title: 'Description',
    displayTextArea: true,
    defaultValue: 'A slim rose gold case, a black dial and a black mesh bracelet. The three hands are the only interruption.',
  },
  highlights: {
    type: ControlType.Array,
    title: 'Highlights',
    maxCount: 8,
    control: { type: ControlType.String, defaultValue: '18k rose gold case' },
    defaultValue: defaultHighlights,
  },
  specs: {
    type: ControlType.Array,
    title: 'Specifications',
    maxCount: 12,
    control: {
      type: ControlType.Object,
      controls: {
        label: { type: ControlType.String, title: 'Label', defaultValue: 'Case' },
        value: { type: ControlType.String, title: 'Value', defaultValue: '40 mm · 18k rose gold' },
      },
    },
    defaultValue: defaultSpecs,
  },
  images: {
    type: ControlType.Array,
    title: 'Gallery',
    maxCount: 8,
    control: {
      type: ControlType.Object,
      controls: {
        image: { type: ControlType.ResponsiveImage, title: 'Image' },
        label: { type: ControlType.String, title: 'View label', defaultValue: 'Full' },
        alt: { type: ControlType.String, title: 'Alt text', defaultValue: '' },
      },
    },
    defaultValue: [],
  },
  primaryLabel: { type: ControlType.String, title: 'Primary CTA', defaultValue: 'Acquire this piece' },
  primaryHref: {
    type: ControlType.String,
    title: 'Primary link',
    defaultValue: '/watch/rose-gold-black-dial-minimalist/order',
  },
  secondaryLabel: {
    type: ControlType.String,
    title: 'Secondary CTA',
    defaultValue: 'Request a private viewing',
  },
  secondaryHref: {
    type: ControlType.String,
    title: 'Secondary link',
    defaultValue: 'mailto:concierge@aurum.example',
  },
  note: {
    type: ControlType.String,
    title: 'Small print',
    defaultValue: 'Complimentary insured delivery · 5-year international warranty',
  },
  detailsTitle: { type: ControlType.String, title: 'Details title', defaultValue: 'The details' },
  specsTitle: { type: ControlType.String, title: 'Specs title', defaultValue: 'Specifications' },
  ...themeControls,
})
