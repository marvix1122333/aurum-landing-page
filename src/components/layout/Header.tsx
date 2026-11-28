import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { easeOut, headerDrop } from '../../lib/motion'

const navLinks = [
  { label: 'Collection', to: '/collection' },
  { label: 'Craftsmanship', to: '/#craftsmanship' },
  { label: 'Heritage', to: '/#heritage' },
  { label: 'Contact', to: '/#contact' },
]

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const reduceMotion = useReducedMotion()
  const lenis = useLenis()

  useEffect(() => {
    if (!menuOpen) return

    lenis?.stop()
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      lenis?.start()
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen, lenis])

  return (
    <motion.header
      variants={headerDrop}
      initial={reduceMotion ? 'visible' : 'hidden'}
      animate="visible"
      className="relative z-40 border-b border-border"
    >
      <div className="container-site flex h-[clamp(4.5rem,6.94vw,7.5rem)] items-center justify-between">
        <Link
          to="/"
          className="group flex items-center gap-[clamp(0.5rem,0.64vw,0.7rem)]"
          aria-label="AURUM — home"
        >
          <img
            src="/icons/aurum-mark.svg"
            alt=""
            className="h-[clamp(2.5rem,3.94vw,4.25rem)] w-auto transition-transform duration-500 ease-out group-hover:rotate-6"
          />
          <span className="font-body text-[clamp(0.95rem,1.22vw,1.3rem)] font-light tracking-[0.2em] text-gold-bright">
            AURUM
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-[clamp(1.5rem,5.77vw,6.35rem)] lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className="group relative py-2 text-[clamp(0.8125rem,0.9vw,1rem)] uppercase tracking-[0.16em] text-ink-muted transition-colors duration-300 hover:text-gold"
            >
              {link.label}
              <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="-mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[0.3rem] lg:hidden"
        >
          <span className="block h-px w-6 bg-ink" />
          <span className="block h-px w-6 bg-ink" />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: easeOut }}
            className="fixed inset-0 z-50 flex flex-col bg-background lg:hidden"
          >
            <div className="container-site flex h-[clamp(4.5rem,6.94vw,7.5rem)] items-center justify-between border-b border-border">
              <span className="flex items-center gap-[0.6rem]">
                <img src="/icons/aurum-mark.svg" alt="" className="h-11 w-auto" />
                <span className="font-body text-base font-light tracking-[0.2em] text-gold-bright">
                  AURUM
                </span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="-mr-2 flex h-11 w-11 items-center justify-center"
              >
                <span className="relative block h-6 w-6">
                  <span className="absolute top-1/2 left-0 block h-px w-6 rotate-45 bg-ink" />
                  <span className="absolute top-1/2 left-0 block h-px w-6 -rotate-45 bg-ink" />
                </span>
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="container-site flex flex-1 flex-col justify-center gap-2"
            >
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.06 * index + 0.1, ease: easeOut }}
                  className="border-b border-border/60"
                >
                  <Link
                    to={link.to}
                    onClick={() => setMenuOpen(false)}
                    className="block py-5 font-heading text-[1.75rem] text-ink transition-colors hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="container-site pb-10">
              <p className="flex items-center gap-4 text-[0.6875rem] uppercase tracking-[0.28em] text-gold">
                <span className="h-px w-10 bg-gold" />
                Swiss made · Since 1887
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
