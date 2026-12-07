import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router'
import { materialGroups } from '../../data/watches'
import { easeHero, headerDrop } from '../../lib/motion'
import { useWishlist } from '../../lib/wishlist'

type NavLink = {
  label: string
  to: string
  children?: { label: string; to: string }[]
}

const collectionChildren: { label: string; to: string }[] = [
  { label: 'All pieces', to: '/collection' },
  ...materialGroups.map((group) => ({
    label: group,
    to: `/collection?material=${encodeURIComponent(group)}`,
  })),
  { label: 'On offer', to: '/collection?offer=1' },
]

const navLinks: NavLink[] = [
  { label: 'Collection', to: '/collection', children: collectionChildren },
  { label: 'Craftsmanship', to: '/#craftsmanship' },
  { label: 'Heritage', to: '/#heritage' },
  { label: 'Contact', to: '/#contact' },
  { label: 'Saved', to: '/wishlist' },
]

/**
 * Fixed site header. Below 1024px the primary nav collapses into a right-hand
 * off-canvas drawer: focus is trapped inside while it is open, Lenis and body
 * scrolling stop, and Escape, the backdrop or a route change closes it and
 * returns focus to the hamburger.
 */
export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const wasOpen = useRef(false)
  const reduceMotion = useReducedMotion()
  const lenis = useLenis()
  const { count: savedCount } = useWishlist()

  /* Browser back/forward (or any history navigation) dismisses the drawer. */
  useEffect(() => {
    const onPopState = () => setMenuOpen(false)
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  /* Never leave the page locked if the viewport grows past the mobile breakpoint. */
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false)
    }

    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    wasOpen.current = true
    lenis?.stop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusables = () =>
      Array.from(
        drawerRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )

    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab') return

      const nodes = focusables()
      if (nodes.length === 0) return

      const index = nodes.indexOf(document.activeElement as HTMLElement)
      if (event.shiftKey && (index <= 0 || index === -1)) {
        event.preventDefault()
        nodes[nodes.length - 1]?.focus()
      } else if (!event.shiftKey && (index === nodes.length - 1 || index === -1)) {
        event.preventDefault()
        nodes[0]?.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      lenis?.start()
    }
  }, [menuOpen, lenis])

  /* Return focus to the trigger only after the drawer has actually closed. */
  useEffect(() => {
    if (menuOpen || !wasOpen.current) return
    wasOpen.current = false
    buttonRef.current?.focus()
  }, [menuOpen])

  return (
    <motion.header
      variants={headerDrop}
      initial={reduceMotion ? 'visible' : 'hidden'}
      animate="visible"
      className="fixed inset-x-0 top-0 z-40 border-b border-border bg-background/88 backdrop-blur-xl"
    >
      <div className="container-site flex h-[var(--header-height)] items-center justify-between">
        <Link
          to="/"
          className="group flex min-h-11 items-center gap-[clamp(0.5rem,0.64vw,0.7rem)]"
          aria-label="AURUM — home"
        >
          <img
            src="/icons/aurum-mark.svg"
            alt=""
            width={150}
            height={150}
            className="h-[clamp(2.5rem,3.94vw,4.25rem)] w-auto transition-transform duration-500 ease-out group-hover:rotate-6"
          />
          <span className="font-body text-[clamp(0.95rem,1.22vw,1.3rem)] font-light tracking-[0.2em] text-gold-bright">
            AURUM
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-[clamp(1.25rem,3.2vw,3.5rem)] lg:flex"
        >
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.label} className="group relative">
                <Link
                  to={link.to}
                  aria-haspopup="true"
                  className="group/link relative flex min-h-11 items-center gap-2 py-2 text-[clamp(0.8125rem,0.9vw,1rem)] tracking-[0.16em] text-ink-muted uppercase transition-colors duration-300 hover:text-gold"
                >
                  {link.label}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 12 12"
                    fill="none"
                    className="h-2.5 w-2.5 text-gold transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                  >
                    <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.3" />
                  </svg>
                  <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-within:scale-x-100" />
                </Link>

                <div className="invisible absolute top-full left-1/2 z-20 w-60 -translate-x-1/2 pt-3 opacity-0 transition-[opacity,transform] duration-200 ease-out group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                  <div className="border border-border bg-background-alt/98 p-2 backdrop-blur-xl">
                    <p className="px-3 py-2 font-body text-[0.5625rem] tracking-[0.28em] text-gold uppercase">
                      By material
                    </p>
                    <ul>
                      {link.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            to={child.to}
                            className="flex min-h-10 items-center justify-between gap-3 px-3 font-body text-[0.75rem] tracking-[0.08em] text-ink-muted uppercase transition-colors duration-300 hover:bg-glow-darker/30 hover:text-gold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold"
                          >
                            {child.label}
                            <svg
                              aria-hidden="true"
                              viewBox="0 0 16 16"
                              fill="none"
                              className="h-3 w-3 opacity-50"
                            >
                              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" />
                            </svg>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <Link
                key={link.label}
                to={link.to}
                className="group relative flex min-h-11 items-center py-2 text-[clamp(0.8125rem,0.9vw,1rem)] tracking-[0.16em] text-ink-muted uppercase transition-colors duration-300 hover:text-gold"
              >
                {link.label}
                {link.label === 'Saved' && savedCount > 0 && (
                  <span className="ml-2 flex h-4 min-w-4 items-center justify-center bg-gold px-1 font-body text-[0.5rem] font-bold tracking-normal text-ink-on-gold">
                    {savedCount}
                  </span>
                )}
                <span className="absolute inset-x-0 bottom-2 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </Link>
            ),
          )}
        </nav>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-drawer"
          className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[0.32rem] lg:hidden"
        >
          <span
            aria-hidden="true"
            className={`block h-px w-6 bg-ink transition-transform duration-300 ease-out ${
              menuOpen ? 'translate-y-[0.2rem] rotate-45' : ''
            }`}
          />
          <span
            aria-hidden="true"
            className={`block h-px w-6 bg-ink transition-transform duration-300 ease-out ${
              menuOpen ? '-translate-y-[0.2rem] -rotate-45' : ''
            }`}
          />
        </button>
      </div>

      {createPortal(
        <AnimatePresence>
          {menuOpen && (
            <div className="fixed inset-0 z-[60] lg:hidden">
              <motion.div
                aria-hidden="true"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: easeHero }}
                onClick={() => setMenuOpen(false)}
                className="absolute inset-0 bg-background/70 backdrop-blur-sm"
              />

              <motion.div
                ref={drawerRef}
                id="mobile-drawer"
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                initial={reduceMotion ? false : { x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.45, ease: easeHero }}
                className="absolute inset-y-0 right-0 flex h-[100dvh] w-full max-w-full flex-col overflow-y-auto overscroll-contain border-l border-border bg-background pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:max-w-[420px]"
                style={{
                  boxShadow:
                    '-24px 0 80px color-mix(in srgb, var(--background) 80%, transparent)',
                }}
              >
                <div className="flex items-center justify-between px-6">
                  <span className="font-body text-[0.625rem] tracking-[0.3em] text-gold uppercase">
                    Menu
                  </span>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close menu"
                    className="flex h-11 w-11 items-center justify-center text-ink transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                      <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </button>
                </div>

                <nav
                  aria-label="Mobile"
                  className="mt-[clamp(1.5rem,5vw,3rem)] flex flex-col px-6"
                >
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.label}
                      initial={reduceMotion ? false : { opacity: 0, x: 28 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.08 * index + 0.12,
                        ease: easeHero,
                      }}
                      className="border-b border-border"
                    >
                      <Link
                        to={link.to}
                        onClick={() => setMenuOpen(false)}
                        className="flex min-h-16 items-center gap-4 py-3 font-heading text-[clamp(1.5rem,7vw,2rem)] leading-tight text-ink transition-colors duration-300 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        <span className="font-body text-[0.625rem] tracking-[0.2em] text-gold">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                        {link.label}
                        {link.label === 'Saved' && savedCount > 0 && (
                          <span className="ml-auto flex h-6 min-w-6 items-center justify-center bg-gold px-1.5 font-body text-[0.625rem] font-bold tracking-normal text-ink-on-gold">
                            {savedCount}
                          </span>
                        )}
                      </Link>

                      {link.children && (
                        <ul className="-mt-1 pb-4 pl-10">
                          {link.children.map((child) => (
                            <li key={child.label}>
                              <Link
                                to={child.to}
                                onClick={() => setMenuOpen(false)}
                                className="flex min-h-10 items-center gap-3 font-body text-[0.6875rem] tracking-[0.16em] text-ink-muted uppercase transition-colors duration-300 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                              >
                                <span
                                  aria-hidden="true"
                                  className="h-px w-3 bg-gold/60"
                                />
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </motion.div>
                  ))}
                </nav>

                <div className="mt-8 px-6">
                  <Link
                    to="/collection"
                    onClick={() => setMenuOpen(false)}
                    style={{ borderRadius: '1.75rem 0 2.25rem 0 / 1.75rem 0 2.5rem 0' }}
                    className="flex min-h-14 w-full items-center justify-center gap-3 bg-gold px-6 font-body text-[0.6875rem] font-medium tracking-[0.24em] text-ink-on-gold uppercase transition-[color,background-color,font-weight] duration-300 hover:bg-gold-hover hover:font-bold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
                  >
                    Explore the collection
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                      <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </Link>
                </div>

                <div className="mt-auto px-6 pt-10">
                  <p className="font-body text-[0.625rem] tracking-[0.24em] text-gold uppercase">
                    Concierge
                  </p>
                  <a
                    href="mailto:concierge@aurum.ch"
                    className="mt-1 inline-flex min-h-11 items-center font-body text-sm text-ink transition-colors hover:text-gold"
                  >
                    concierge@aurum.ch
                  </a>
                  <p className="font-body text-[0.6875rem] tracking-[0.2em] text-ink-muted uppercase">
                    Geneva · Le Brassus
                  </p>

                  <div className="mt-5 flex items-center gap-6 border-t border-border pt-4 font-body text-[0.625rem] tracking-[0.2em] text-ink-muted uppercase">
                    <a
                      href="https://www.instagram.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center transition-colors hover:text-gold"
                    >
                      Instagram
                    </a>
                    <a
                      href="https://www.pinterest.com/"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-11 items-center transition-colors hover:text-gold"
                    >
                      Pinterest
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </motion.header>
  )
}
