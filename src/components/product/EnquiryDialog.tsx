import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { useCallback, useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { formatPrice, type Watch } from '../../data/watches'
import { easeOut } from '../../lib/motion'

type EnquiryDialogProps = {
  watch: Watch
  open: boolean
  onClose: () => void
}

/**
 * Private-viewing request. There is no checkout on AURUM — a client advisor
 * replies by email — so the form is the end of the journey. It validates
 * natively, confirms in place and closes with Escape or a backdrop click.
 */
export function EnquiryDialog({ watch, open, onClose }: EnquiryDialogProps) {
  const [sent, setSent] = useState(false)
  const nameRef = useRef<HTMLInputElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const successRef = useRef<HTMLButtonElement>(null)
  const lenis = useLenis()
  const reduceMotion = useReducedMotion()

  const close = useCallback(() => {
    setSent(false)
    onClose()
  }, [onClose])

  useEffect(() => {
    if (sent) successRef.current?.focus()
  }, [sent])

  useEffect(() => {
    if (!open) return

    const trigger = document.activeElement as HTMLElement | null
    lenis?.stop()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    nameRef.current?.focus()

    const focusables = () =>
      Array.from(
        panelRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, textarea, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      )

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close()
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

    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
      lenis?.start()
      trigger?.focus()
    }
  }, [open, close, lenis])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSent(true)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-heading"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: easeOut }}
          onClick={close}
          className="fixed inset-0 z-50 flex items-end justify-center overflow-y-auto bg-background/80 p-4 backdrop-blur-sm sm:items-center"
        >
          <motion.div
            ref={panelRef}
            onClick={(event) => event.stopPropagation()}
            initial={reduceMotion ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.35, ease: easeOut }}
            className="relative w-full max-w-[34rem] border border-border bg-background-alt p-[clamp(1.5rem,4vw,2.75rem)]"
          >
            <button
              type="button"
              onClick={close}
              aria-label="Close enquiry"
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center text-ink-muted transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>

            <p className="flex items-center gap-3 font-body text-[0.625rem] tracking-[0.26em] text-gold uppercase">
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              Private viewing
            </p>

            <h2
              id="enquiry-heading"
              className="mt-5 font-serif text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] font-medium tracking-[0.04em] text-ink"
            >
              {sent ? 'Thank you.' : watch.name}
            </h2>

            {sent ? (
              <motion.div
                key="success"
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: easeOut }}
                aria-live="polite"
                className="mt-4"
              >
                <div className="flex items-center gap-5 border-y border-border py-5">
                  <motion.span
                    initial={reduceMotion ? false : { scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.5, ease: easeOut }}
                    className="relative flex h-16 w-16 shrink-0 items-center justify-center text-gold"
                  >
                    <motion.svg
                      aria-hidden="true"
                      viewBox="0 0 64 64"
                      fill="none"
                      className="absolute inset-0 h-full w-full"
                    >
                      <motion.circle
                        cx="32"
                        cy="32"
                        r="30"
                        stroke="currentColor"
                        strokeWidth="1"
                        initial={reduceMotion ? false : { pathLength: 0, opacity: 0.4 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 0.9, ease: easeOut }}
                      />
                      <motion.path
                        d="m20 33 8 8 16-18"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ delay: reduceMotion ? 0 : 0.42, duration: 0.5, ease: easeOut }}
                      />
                    </motion.svg>
                    <span
                      aria-hidden="true"
                      className="absolute inset-3 bg-gold/10"
                    />
                  </motion.span>

                  <div>
                    <p className="font-body text-[0.5625rem] tracking-[0.28em] text-gold uppercase">
                      Request received
                    </p>
                    <p className="mt-1 font-serif text-[clamp(1.125rem,1.6vw,1.375rem)] leading-tight text-ink">
                      A private advisor will write within one business day.
                    </p>
                  </div>
                </div>

                <dl className="mt-5 divide-y divide-border border-b border-border text-[0.8125rem]">
                  <div className="flex items-baseline justify-between gap-6 py-2.5">
                    <dt className="font-body text-[0.5625rem] tracking-[0.22em] text-ink-muted uppercase">
                      Piece
                    </dt>
                    <dd className="text-right font-serif text-[1.0625rem] text-ink">{watch.name}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-6 py-2.5">
                    <dt className="font-body text-[0.5625rem] tracking-[0.22em] text-ink-muted uppercase">
                      Reference
                    </dt>
                    <dd className="text-right font-body text-[0.75rem] tracking-[0.16em] text-ink uppercase">
                      {watch.ref}
                    </dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-6 py-2.5">
                    <dt className="font-body text-[0.5625rem] tracking-[0.22em] text-ink-muted uppercase">
                      Guide price
                    </dt>
                    <dd className="text-right font-serif text-[1.125rem] text-gold">
                      {formatPrice(watch.price)}
                    </dd>
                  </div>
                </dl>

                <p className="mt-5 font-body text-[0.875rem] leading-relaxed text-ink-muted">
                  Nothing has been charged. Reply to the confirmation email with any questions, or
                  ask your advisor to arrange a boutique or video viewing.
                </p>

                <button
                  ref={successRef}
                  type="button"
                  onClick={close}
                  className="mt-7 flex h-14 w-full items-center justify-center gap-3 border border-gold/60 px-8 font-body text-[0.6875rem] tracking-[0.24em] text-gold uppercase transition-[color,background-color,border-color,font-weight] duration-300 hover:bg-gold hover:font-bold hover:text-ink-on-gold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
                >
                  Back to the piece
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                    <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6">
                <p className="font-body text-[0.875rem] leading-relaxed text-ink-muted">
                  Leave your details and we will arrange a private viewing of the{' '}
                  <span className="text-ink">{watch.name}</span>, reference {watch.ref}, in the
                  boutique or by video.
                </p>

                <div className="mt-7 space-y-5">
                  <label className="block">
                    <span className="font-body text-[0.625rem] tracking-[0.22em] text-ink-muted uppercase">
                      Name
                    </span>
                    <input
                      ref={nameRef}
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      className="mt-2 w-full border-b border-border bg-transparent pb-2 font-body text-base text-ink transition-colors outline-none focus:border-gold"
                    />
                  </label>

                  <label className="block">
                    <span className="font-body text-[0.625rem] tracking-[0.22em] text-ink-muted uppercase">
                      Email
                    </span>
                    <input
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      className="mt-2 w-full border-b border-border bg-transparent pb-2 font-body text-base text-ink transition-colors outline-none focus:border-gold"
                    />
                  </label>

                  <label className="block">
                    <span className="font-body text-[0.625rem] tracking-[0.22em] text-ink-muted uppercase">
                      Message <span className="normal-case">(optional)</span>
                    </span>
                    <textarea
                      name="message"
                      rows={3}
                      defaultValue={`I would like to arrange a viewing of the ${watch.name}.`}
                      className="mt-2 w-full resize-none border-b border-border bg-transparent pb-2 font-body text-base leading-relaxed text-ink transition-colors outline-none focus:border-gold"
                    />
                  </label>
                </div>

                <button
                  type="submit"
                  style={{ borderRadius: '1.75rem 0 2.25rem 0 / 1.75rem 0 2.5rem 0' }}
                  className="mt-8 flex h-14 w-full items-center justify-center bg-gold font-body text-[0.6875rem] font-medium tracking-[0.24em] text-ink-on-gold uppercase transition-[color,background-color,font-weight] duration-300 hover:bg-gold-hover hover:font-bold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
                >
                  Request a viewing
                </button>

                <p className="mt-4 text-center font-body text-[0.625rem] tracking-[0.16em] text-ink-muted uppercase">
                  No payment is taken · Reply within one business day
                </p>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
