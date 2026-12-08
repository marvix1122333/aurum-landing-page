import { addPropertyControls, ControlType } from 'framer'
import { useEffect, useState } from 'react'
import {
  AurumMark,
  imageAlt,
  imageSrc,
  themeControls,
  themeVars,
  useAurumStyles,
} from './kit.tsx'
import type { ImageValue, ThemeProps } from './kit.tsx'

type NavLink = {
  label?: string
  href?: string
  children?: { label?: string; href?: string }[]
}

type SiteHeaderProps = ThemeProps & {
  brand?: string
  brandHref?: string
  logo?: ImageValue
  links?: NavLink[]
  sticky?: boolean
  ctaLabel?: string
  ctaHref?: string
}

const defaultLinks: NavLink[] = [
  {
    label: 'Collection',
    href: '/collection',
    children: [
      { label: 'All pieces', href: '/collection' },
      { label: 'Steel & ceramic', href: '/collection?material=Steel%20%26%20ceramic' },
      { label: 'Gold & steel', href: '/collection?material=Gold%20%26%20steel' },
      { label: 'Solid gold', href: '/collection?material=Solid%20gold' },
      { label: 'Diamond-set', href: '/collection?material=Diamond-set' },
      { label: 'On offer', href: '/collection?offer=1' },
    ],
  },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Heritage', href: '#heritage' },
  { label: 'Contact', href: '#contact' },
  { label: 'Saved', href: '/wishlist' },
]

/**
 * The AURUM header. The full nav appears above 900px; below that the links fold
 * into a panel under the bar. Dropdowns open on hover and keyboard focus.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function SiteHeader(props: SiteHeaderProps) {
  useAurumStyles()

  const {
    brand = 'AURUM',
    brandHref = '/',
    logo,
    links = defaultLinks,
    sticky = true,
    ctaLabel = '',
    ctaHref = '#collection',
  } = props

  const [open, setOpen] = useState(false)
  const logoSrc = imageSrc(logo)

  useEffect(() => {
    if (!open) return

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const desktop = window.matchMedia('(min-width: 900px)')
    const onChange = () => {
      if (desktop.matches) setOpen(false)
    }

    document.addEventListener('keydown', onKey)
    desktop.addEventListener('change', onChange)
    return () => {
      document.removeEventListener('keydown', onKey)
      desktop.removeEventListener('change', onChange)
    }
  }, [open])

  return (
    <header
      className={`aurum-root aurum-header${sticky ? ' aurum-header--sticky' : ''}`}
      style={themeVars(props)}
    >
      <div className="aurum-container">
        <div className="aurum-header__inner">
          <a className="aurum-header__brand" href={brandHref} aria-label={`${brand} — home`}>
            {logoSrc ? (
              <img
                src={logoSrc}
                alt={imageAlt(logo, '')}
                className="aurum-header__brand-icon"
                style={{ height: 'clamp(2.5rem, 3.94cqw, 4.25rem)', width: 'auto' }}
              />
            ) : (
              <span className="aurum-header__brand-icon" style={{ display: 'block', color: 'var(--aurum-accent)' }}>
                <AurumMark size={54} />
              </span>
            )}
            <span className="aurum-header__wordmark">{brand}</span>
          </a>

          <nav className="aurum-nav" aria-label="Primary">
            {links.map((link, index) => {
              const hasChildren = (link.children?.length || 0) > 0
              return (
                <div key={`${link.label}-${index}`} className="aurum-nav__item">
                  <a
                    className="aurum-header__link"
                    href={link.href || '#'}
                    aria-haspopup={hasChildren ? 'true' : undefined}
                  >
                    {link.label}
                    {hasChildren && (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 12 12"
                        fill="none"
                        className="aurum-nav__toggle-icon"
                        style={{ width: '0.625rem', height: '0.625rem', marginLeft: '0.5rem', color: 'var(--aurum-accent)' }}
                      >
                        <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.3" />
                      </svg>
                    )}
                  </a>

                  {hasChildren && (
                    <div className="aurum-nav__menu">
                      <div className="aurum-nav__menu-inner">
                        <p className="aurum-nav__menu-title">By material</p>
                        {link.children?.map((child, childIndex) => (
                          <a
                            key={`${child.label}-${childIndex}`}
                            className="aurum-nav__sublink"
                            href={child.href || '#'}
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {ctaLabel && (
              <a
                className="aurum-btn aurum-btn--ghost"
                href={ctaHref}
                style={{ minHeight: '2.75rem', height: '2.75rem', paddingInline: '1.25rem', fontSize: '0.625rem' }}
              >
                {ctaLabel}
              </a>
            )}

            <button
              type="button"
              className="aurum-header__toggle"
              aria-expanded={open}
              aria-controls="aurum-mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((value) => !value)}
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" style={{ width: '1.125rem', height: '1.125rem' }}>
                {open ? (
                  <path d="M5 5l14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.4" />
                ) : (
                  <path d="M3 7h18M3 12h18M3 17h18" stroke="currentColor" strokeWidth="1.4" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="aurum-header__panel" id="aurum-mobile-nav">
          {links.map((link, index) => (
            <div key={`${link.label}-${index}`}>
              <a
                className="aurum-header__panel-link"
                href={link.href || '#'}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
              {link.children?.map((child, childIndex) => (
                <a
                  key={`${child.label}-${childIndex}`}
                  className="aurum-header__panel-sub"
                  href={child.href || '#'}
                  onClick={() => setOpen(false)}
                >
                  {child.label}
                </a>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  )
}

SiteHeader.defaultProps = {
  brand: 'AURUM',
  brandHref: '/',
  links: defaultLinks,
  sticky: true,
  ctaLabel: '',
  ctaHref: '#collection',
}

addPropertyControls(SiteHeader, {
  brand: { type: ControlType.String, title: 'Wordmark', defaultValue: 'AURUM' },
  brandHref: { type: ControlType.String, title: 'Home link', defaultValue: '/' },
  logo: {
    type: ControlType.ResponsiveImage,
    title: 'Logo',
    description: 'Optional — the drawn AURUM mark is used when empty.',
  },
  links: {
    type: ControlType.Array,
    title: 'Navigation',
    maxCount: 8,
    control: {
      type: ControlType.Object,
      controls: {
        label: { type: ControlType.String, title: 'Label', defaultValue: 'Collection' },
        href: { type: ControlType.String, title: 'Link', defaultValue: '/collection' },
        children: {
          type: ControlType.Array,
          title: 'Dropdown',
          maxCount: 10,
          control: {
            type: ControlType.Object,
            controls: {
              label: { type: ControlType.String, title: 'Label', defaultValue: 'All pieces' },
              href: { type: ControlType.String, title: 'Link', defaultValue: '/collection' },
            },
          },
          defaultValue: [],
        },
      },
    },
    defaultValue: defaultLinks,
  },
  sticky: { type: ControlType.Boolean, title: 'Sticky', defaultValue: true },
  ctaLabel: { type: ControlType.String, title: 'CTA label', defaultValue: '' },
  ctaHref: { type: ControlType.String, title: 'CTA link', defaultValue: '#collection' },
  ...themeControls,
})
