import { motion, useReducedMotion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { easeOut } from '../../lib/motion'
import { Footer } from './Footer'
import { Header } from './Header'

/**
 * Shared page shell: header, routed content and footer.
 *
 * Every route mounts through here, so it also owns the two things that must
 * happen on navigation: the Lenis instance jumps to the top immediately, and
 * the new page fades in over half a second.
 */
export function Layout() {
  const { pathname, hash } = useLocation()
  const lenis = useLenis()
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    /* A hash link wins when its target exists; otherwise start at the top. */
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        lenis?.scrollTo(target, { immediate: true })
        return
      }
    }

    if (lenis) lenis.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [pathname, hash, lenis])

  return (
    <>
      <Header />
      <motion.main
        id="main-content"
        key={pathname}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: easeOut }}
        className="pt-[var(--header-height)]"
      >
        <Outlet />
      </motion.main>
      <Footer />
    </>
  )
}
