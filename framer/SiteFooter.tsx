import { addPropertyControls, ControlType } from 'framer'
import {
  AurumMark,
  imageAlt,
  imageSrc,
  themeControls,
  themeVars,
  useAurumStyles,
} from './kit.tsx'
import type { ImageValue, ThemeProps } from './kit.tsx'

type FooterLink = { label?: string; href?: string }
type FooterColumn = { title?: string; links?: FooterLink[] }

type SiteFooterProps = ThemeProps & {
  brand?: string
  brandHref?: string
  logo?: ImageValue
  tagline?: string
  since?: string
  columns?: FooterColumn[]
  legal?: string
  credit?: string
}

const defaultColumns: FooterColumn[] = [
  {
    title: 'Collection',
    links: [
      { label: 'Diamond-Set Gold Roman Date', href: '/watch/diamond-gold-roman-date' },
      { label: 'Diamond-Set Steel Date', href: '/watch/diamond-steel-date' },
      { label: 'Diamond-Set Steel Blue Wave', href: '/watch/diamond-steel-blue-wave' },
      { label: 'Rose Gold Speckled-Dial Subdial', href: '/watch/rose-gold-speckled-subdial' },
      { label: 'View all pieces', href: '/collection' },
    ],
  },
  {
    title: 'Maison',
    links: [
      { label: 'Heritage', href: '#heritage' },
      { label: 'Craftsmanship', href: '#craftsmanship' },
      { label: 'Ateliers', href: '#technical' },
      { label: 'Careers', href: '#contact' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Boutiques', href: '#contact' },
      { label: 'Authorized dealer', href: '#contact' },
      { label: 'Service center', href: '#contact' },
      { label: 'Press', href: '#contact' },
    ],
  },
]

/**
 * The closing footer: mark and wordmark, a serif tagline, then catalogue,
 * maison and contact columns above the legal line.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function SiteFooter(props: SiteFooterProps) {
  useAurumStyles()

  const {
    brand = 'AURUM',
    brandHref = '/',
    logo,
    tagline = 'Precision Beyond Time',
    since = 'Since 1952',
    columns = defaultColumns,
    legal = '© 2026 AURUM Horlogerie SA · All Rights Reserved',
    credit = 'Made by Marvix',
  } = props

  const logoSrc = imageSrc(logo)

  return (
    <footer id="contact" className="aurum-root aurum-footer" style={themeVars(props)}>
      <div className="aurum-container">
        <div className="aurum-footer__grid">
          <div>
            <a className="aurum-footer__brand" href={brandHref} aria-label={`${brand} — home`}>
              {logoSrc ? (
                <img
                  src={logoSrc}
                  alt={imageAlt(logo, '')}
                  style={{ height: 'clamp(4.5rem, 7cqw, 7.5rem)', width: 'auto' }}
                />
              ) : (
                <span className="aurum-footer__mark">
                  <AurumMark size={96} />
                </span>
              )}
              <span className="aurum-footer__wordmark">{brand}</span>
            </a>

            <p className="aurum-footer__tagline">
              {tagline}
              {since && (
                <>
                  <br />
                  {since}
                </>
              )}
            </p>
          </div>

          {columns.map((column, index) => (
            <div key={`${column.title}-${index}`}>
              <h2 className="aurum-footer__title">{column.title}</h2>
              <ul className="aurum-footer__links">
                {column.links?.map((link, linkIndex) => (
                  <li key={`${link.label}-${linkIndex}`}>
                    <a href={link.href || '#'}>{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="aurum-footer__bottom">
          <p>{legal}</p>
          <p>{credit}</p>
        </div>
      </div>
    </footer>
  )
}

SiteFooter.defaultProps = {
  brand: 'AURUM',
  brandHref: '/',
  tagline: 'Precision Beyond Time',
  since: 'Since 1952',
  columns: defaultColumns,
  legal: '© 2026 AURUM Horlogerie SA · All Rights Reserved',
  credit: 'Made by Marvix',
}

addPropertyControls(SiteFooter, {
  brand: { type: ControlType.String, title: 'Wordmark', defaultValue: 'AURUM' },
  brandHref: { type: ControlType.String, title: 'Home link', defaultValue: '/' },
  logo: {
    type: ControlType.ResponsiveImage,
    title: 'Logo',
    description: 'Optional — the drawn AURUM mark is used when empty.',
  },
  tagline: { type: ControlType.String, title: 'Tagline', defaultValue: 'Precision Beyond Time' },
  since: { type: ControlType.String, title: 'Second line', defaultValue: 'Since 1952' },
  columns: {
    type: ControlType.Array,
    title: 'Columns',
    maxCount: 4,
    control: {
      type: ControlType.Object,
      controls: {
        title: { type: ControlType.String, title: 'Title', defaultValue: 'Collection' },
        links: {
          type: ControlType.Array,
          title: 'Links',
          maxCount: 12,
          control: {
            type: ControlType.Object,
            controls: {
              label: { type: ControlType.String, title: 'Label', defaultValue: 'View all pieces' },
              href: { type: ControlType.String, title: 'Link', defaultValue: '/collection' },
            },
          },
          defaultValue: [],
        },
      },
    },
    defaultValue: defaultColumns,
  },
  legal: {
    type: ControlType.String,
    title: 'Legal',
    defaultValue: '© 2026 AURUM Horlogerie SA · All Rights Reserved',
  },
  credit: { type: ControlType.String, title: 'Credit', defaultValue: 'Made by Marvix' },
  ...themeControls,
})
