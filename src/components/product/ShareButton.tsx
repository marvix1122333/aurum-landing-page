import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { easeOut } from '../../lib/motion'

/**
 * Copies the product URL. The toast is announced politely and sits above the
 * mobile enquiry bar, so the confirmation is never hidden.
 */
export function ShareButton() {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)
  const reduceMotion = useReducedMotion()

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  async function handleShare() {
    const url = window.location.href
    let copiedNow = false

    try {
      await navigator.clipboard.writeText(url)
      copiedNow = true
    } catch {
      try {
        const field = document.createElement('textarea')
        field.value = url
        field.setAttribute('readonly', '')
        field.style.position = 'fixed'
        field.style.opacity = '0'
        document.body.appendChild(field)
        field.select()
        copiedNow = document.execCommand('copy')
        field.remove()
      } catch {
        copiedNow = false
      }
    }

    if (!copiedNow && navigator.share) {
      try {
        await navigator.share({ title: document.title, url })
        copiedNow = true
      } catch {
        copiedNow = false
      }
    }

    if (!copiedNow) return

    setCopied(true)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2600)
  }

  return (
    <>
      <button
        type="button"
        onClick={handleShare}
        className="flex h-[3.5rem] items-center justify-center gap-3 border border-border px-5 font-body text-[0.625rem] tracking-[0.2em] text-ink-muted uppercase transition-[color,border-color,font-weight] duration-300 hover:border-gold/50 hover:font-bold hover:text-ink focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
          <circle cx="18" cy="5" r="2.4" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="6" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="18" cy="19" r="2.4" stroke="currentColor" strokeWidth="1.3" />
          <path d="m8.1 10.8 7.8-4.5M8.1 13.2l7.8 4.5" stroke="currentColor" strokeWidth="1.3" />
        </svg>
        Share
      </button>

      <AnimatePresence>
        {copied && (
          <motion.p
            role="status"
            aria-live="polite"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: reduceMotion ? 0 : 0.3, ease: easeOut }}
            className="fixed bottom-[calc(env(safe-area-inset-bottom)+5.75rem)] left-1/2 z-[55] flex -translate-x-1/2 items-center gap-2 border border-gold/40 bg-background-alt/95 px-4 py-3 font-body text-[0.625rem] tracking-[0.2em] text-ink uppercase shadow-none backdrop-blur-md lg:bottom-8"
          >
            <span aria-hidden="true" className="h-1 w-1 rotate-45 bg-gold" />
            Link copied
          </motion.p>
        )}
      </AnimatePresence>
    </>
  )
}
