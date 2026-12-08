import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useLenis } from 'lenis/react'
import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode, RefObject } from 'react'
import { Link, useParams } from 'react-router'
import { WatchViewMedia } from '../components/product/WatchViewMedia'
import { formatPrice, getWatch, isOnOffer } from '../data/watches'
import { easeOut, fadeUpSoft } from '../lib/motion'
import { NotFound } from './NotFound'

const deliveries = [
  {
    value: 'delivery',
    label: 'Insured delivery',
    detail: 'Complimentary, fully insured and signed for, dispatched within two business days.',
  },
  {
    value: 'boutique',
    label: 'Boutique collection',
    detail: 'Geneva salon, by private appointment, at a time that suits you.',
  },
] as const

const payments = [
  {
    value: 'transfer',
    label: 'Bank transfer',
    detail: 'An invoice with our Zürich account follows once the piece is confirmed.',
  },
  {
    value: 'card',
    label: 'Secure card link',
    detail: 'A single-use payment link, valid for 48 hours, sent by your advisor.',
  },
  {
    value: 'call',
    label: 'Advisor call',
    detail: 'A client advisor takes payment personally, by telephone or in the salon.',
  },
] as const

type DeliveryValue = (typeof deliveries)[number]['value']
type PaymentValue = (typeof payments)[number]['value']

type PlacedOrder = {
  reference: string
  name: string
  email: string
  delivery: string
  payment: string
}

const fieldClass =
  'mt-2 w-full border-b border-border bg-transparent pb-2 font-body text-base text-ink transition-colors outline-none placeholder:text-ink-muted/40 focus:border-gold'

const ctaClass =
  'flex h-14 w-full items-center justify-center gap-3 bg-gold px-6 font-body text-[0.6875rem] font-medium tracking-[0.24em] text-ink-on-gold uppercase transition-[color,background-color,font-weight] duration-300 hover:bg-gold-hover hover:font-bold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none'

const ctaShape = { borderRadius: '1.75rem 0 2.25rem 0 / 1.75rem 0 2.5rem 0' }

/**
 * Single-piece order page. AURUM does not take payment on the site, so this
 * collects the client's details, delivery and payment preference, then hands
 * the order to an advisor with a reference the client can quote. The summary
 * stays beside the form on desktop and follows it on mobile.
 */
export function OrderPage() {
  const { slug } = useParams()
  const watch = getWatch(slug)
  const [delivery, setDelivery] = useState<DeliveryValue>('delivery')
  const [payment, setPayment] = useState<PaymentValue>('transfer')
  const [placed, setPlaced] = useState<PlacedOrder | null>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const reduceMotion = useReducedMotion()
  const lenis = useLenis()

  /* A confirmation replaces a long form, so bring the client back to the top
     and put keyboard focus on the new heading. */
  useEffect(() => {
    if (!placed) return
    headingRef.current?.focus({ preventScroll: true })
    if (lenis) lenis.scrollTo(0, { duration: reduceMotion ? 0 : 0.9 })
    else window.scrollTo(0, 0)
  }, [placed, lenis, reduceMotion])

  if (!watch) return <NotFound />

  const onOffer = isOnOffer(watch)
  const saving = watch.originalPrice ? watch.originalPrice - watch.price : 0
  const chosenDelivery = deliveries.find((option) => option.value === delivery) ?? deliveries[0]
  const chosenPayment = payments.find((option) => option.value === payment) ?? payments[0]

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return

    const data = new FormData(event.currentTarget)
    setPlaced({
      reference: `AU-${watch.ref.replace(/^AU-/, '')}-${Math.floor(1000 + Math.random() * 9000)}`,
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? '').trim(),
      delivery: chosenDelivery.label,
      payment: chosenPayment.label,
    })
  }

  return (
    <section
      aria-labelledby="order-heading"
      className="relative overflow-hidden bg-background pt-[clamp(2rem,4vw,4rem)] pb-[clamp(4rem,7vw,8rem)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(48% 58% at 94% -4%, color-mix(in srgb, var(--glow) 16%, transparent), transparent 72%)',
        }}
      />

      <div className="container-site relative">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-x-3 gap-y-1 font-body text-[0.5625rem] tracking-[0.24em] text-ink-muted uppercase"
        >
          <Link
            to="/collection"
            className="inline-flex min-h-11 items-center transition-[color,font-weight] duration-300 hover:font-bold hover:text-gold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none"
          >
            Collection
          </Link>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <Link
            to={`/watch/${watch.slug}`}
            className="inline-flex min-h-11 max-w-[16rem] items-center truncate transition-[color,font-weight] duration-300 hover:font-bold hover:text-gold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none"
          >
            {watch.name}
          </Link>
          <span aria-hidden="true" className="text-border">
            /
          </span>
          <span aria-current="page" className="inline-flex min-h-11 items-center text-gold">
            Order
          </span>
        </nav>

        <AnimatePresence mode="wait" initial={false}>
          {placed ? (
            <motion.div
              key="receipt"
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0 }}
              transition={{ duration: 0.4, ease: easeOut }}
              aria-live="polite"
            >
              <OrderReceipt
                watch={watch}
                order={placed}
                headingRef={headingRef}
                reduceMotion={Boolean(reduceMotion)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={reduceMotion ? false : 'hidden'}
              animate="visible"
              variants={fadeUpSoft}
            >
              <header className="mt-[clamp(1.5rem,2.6vw,2.5rem)] max-w-[56rem]">
                <p className="flex items-center gap-4 font-body text-[0.625rem] tracking-[0.26em] text-gold uppercase">
                  <span aria-hidden="true" className="h-px w-10 bg-gold" />
                  Private order · {watch.ref}
                </p>

                <h1
                  id="order-heading"
                  className="mt-[clamp(1rem,1.8vw,1.5rem)] font-heading text-[clamp(2rem,4.8vw,4rem)] leading-[1.02] font-normal tracking-[0.03em] text-ink"
                >
                  Complete your
                  <span className="block text-transparent [-webkit-text-stroke:0.014em_var(--gold)]">
                    order.
                  </span>
                </h1>

                <p className="mt-[clamp(1.25rem,2vw,1.75rem)] max-w-[58ch] font-body text-[clamp(0.9375rem,1.05vw,1.0625rem)] leading-[1.85] text-ink-muted">
                  The <span className="text-ink">{watch.name}</span>, reference {watch.ref}. A client
                  advisor confirms availability and writes to you personally before anything is
                  charged.
                </p>
              </header>

              <form
                onSubmit={handleSubmit}
                className="mt-[clamp(2.5rem,4.5vw,4.5rem)] grid gap-[clamp(2.5rem,4vw,4rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start"
              >
                <div className="space-y-[clamp(2.5rem,4vw,3.5rem)]">
                  <FormSection
                    step="01"
                    title="Your details"
                    description="We use these only to confirm the order and arrange delivery or collection."
                  >
                    <div className="mt-6 grid gap-x-6 gap-y-7 sm:grid-cols-2">
                      <Field
                        label="Full name"
                        name="name"
                        autoComplete="name"
                        required
                        className="sm:col-span-2"
                      />
                      <Field label="Email" name="email" type="email" autoComplete="email" required />
                      <Field
                        label="Telephone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                      />
                    </div>
                  </FormSection>

                  <FormSection
                    step="02"
                    title="Delivery"
                    description="Every piece travels fully insured and is handed over against signature."
                  >
                    <div
                      role="radiogroup"
                      aria-labelledby="delivery-heading"
                      className="mt-6 grid gap-3 sm:grid-cols-2"
                    >
                      {deliveries.map((option) => (
                        <ChoiceCard
                          key={option.value}
                          name="delivery"
                          value={option.value}
                          label={option.label}
                          detail={option.detail}
                          checked={delivery === option.value}
                          onSelect={() => setDelivery(option.value)}
                        />
                      ))}
                    </div>

                    {delivery === 'delivery' ? (
                      <div className="mt-6 grid gap-x-6 gap-y-7 sm:grid-cols-2">
                        <Field
                          label="Address"
                          name="address"
                          autoComplete="street-address"
                          required
                          className="sm:col-span-2"
                        />
                        <Field
                          label="City"
                          name="city"
                          autoComplete="address-level2"
                          required
                        />
                        <Field
                          label="Postcode"
                          name="postcode"
                          autoComplete="postal-code"
                          required
                        />
                        <Field
                          label="Country"
                          name="country"
                          autoComplete="country-name"
                          required
                          className="sm:col-span-2"
                        />
                      </div>
                    ) : (
                      <p className="mt-5 border-l border-gold/40 pl-4 font-body text-[0.8125rem] leading-relaxed text-ink-muted">
                        Your advisor writes to arrange a time and sends the salon address and a
                        private appointment card.
                      </p>
                    )}
                  </FormSection>

                  <FormSection
                    step="03"
                    title="Payment"
                    description="Choose how you would like to settle. No payment details are collected on this page."
                  >
                    <div
                      role="radiogroup"
                      aria-labelledby="payment-heading"
                      className="mt-6 space-y-3"
                    >
                      {payments.map((option) => (
                        <ChoiceCard
                          key={option.value}
                          name="payment"
                          value={option.value}
                          label={option.label}
                          detail={option.detail}
                          checked={payment === option.value}
                          onSelect={() => setPayment(option.value)}
                        />
                      ))}
                    </div>
                  </FormSection>
                </div>

                <aside
                  aria-labelledby="summary-heading"
                  className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]"
                >
                  <div className="border border-border bg-background-alt p-[clamp(1.25rem,2.2vw,2rem)]">
                    <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
                      <h2
                        id="summary-heading"
                        className="font-body text-[0.625rem] tracking-[0.26em] text-gold uppercase"
                      >
                        Order summary
                      </h2>
                      <span className="font-body text-[0.5625rem] tracking-[0.2em] text-ink-muted uppercase">
                        {watch.ref}
                      </span>
                    </div>

                    <div className="mt-5 flex gap-4">
                      <WatchViewMedia
                        watch={watch}
                        view={watch.views[0]}
                        sizes="96px"
                        decorative
                        className="aspect-[4/5] w-20 shrink-0 border border-border"
                      />
                      <div className="min-w-0">
                        <p className="font-serif text-[clamp(1.125rem,1.5vw,1.35rem)] leading-tight text-ink">
                          {watch.name}
                        </p>
                        <p className="mt-2 font-body text-[0.5625rem] leading-relaxed tracking-[0.16em] text-ink-muted uppercase">
                          {watch.finish} · {watch.dialColor} dial
                        </p>
                      </div>
                    </div>

                    <dl className="mt-6 divide-y divide-border/70 border-y border-border text-[0.8125rem]">
                      <SummaryRow label="Guide price" value={formatPrice(watch.price)} />
                      {onOffer && saving > 0 && (
                        <SummaryRow
                          label="Private offer"
                          value={`− ${formatPrice(saving)}`}
                          highlight
                        />
                      )}
                      <SummaryRow label="Insured delivery" value="Complimentary" />
                      <SummaryRow label="Duties & taxes" value="Included" />
                    </dl>

                    <div className="flex items-baseline justify-between gap-4 pt-4">
                      <span className="font-body text-[0.625rem] tracking-[0.22em] text-ink-muted uppercase">
                        Total
                      </span>
                      <span className="font-serif text-[clamp(1.5rem,2.2vw,2rem)] leading-none tracking-[0.04em] text-gold oldstyle-nums">
                        {formatPrice(watch.price)}
                      </span>
                    </div>

                    <button type="submit" style={ctaShape} className={`${ctaClass} mt-6`}>
                      Place order
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                        <path
                          d="M4 12h15M13 6l6 6-6 6"
                          stroke="currentColor"
                          strokeWidth="1.4"
                        />
                      </svg>
                    </button>

                    <p className="mt-4 font-body text-[0.5625rem] leading-relaxed tracking-[0.16em] text-ink-muted uppercase">
                      No payment is taken online · An advisor confirms within one business day
                    </p>
                  </div>

                  <div className="mt-4 border border-border/70 p-5">
                    <p className="font-serif text-[1.125rem] text-ink">Prefer to order in person?</p>
                    <p className="mt-2 font-body text-[0.8125rem] leading-relaxed text-ink-muted">
                      Write to the concierge at{' '}
                      <a
                        href="mailto:concierge@aurum.ch"
                        className="text-gold underline decoration-gold/40 underline-offset-4 transition-[font-weight] duration-300 hover:font-bold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none"
                      >
                        concierge@aurum.ch
                      </a>{' '}
                      or{' '}
                      <Link
                        to={`/watch/${watch.slug}`}
                        className="text-gold underline decoration-gold/40 underline-offset-4 transition-[font-weight] duration-300 hover:font-bold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none"
                      >
                        return to the piece
                      </Link>{' '}
                      to request a private viewing.
                    </p>
                  </div>
                </aside>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

/* -------------------------------------------------------------------------- */
/* Confirmation                                                               */
/* -------------------------------------------------------------------------- */

function OrderReceipt({
  watch,
  order,
  headingRef,
  reduceMotion,
}: {
  watch: NonNullable<ReturnType<typeof getWatch>>
  order: PlacedOrder
  headingRef: RefObject<HTMLHeadingElement | null>
  reduceMotion: boolean
}) {
  const firstName = order.name.split(' ')[0] || 'Thank you'

  return (
    <div className="mt-[clamp(2rem,4vw,3.5rem)] max-w-[48rem]">
      <div className="flex items-center gap-5">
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
          <span aria-hidden="true" className="absolute inset-3 bg-gold/10" />
        </motion.span>

        <p className="font-body text-[0.625rem] tracking-[0.28em] text-gold uppercase">
          Order received
        </p>
      </div>

      <h1
        id="order-heading"
        ref={headingRef}
        tabIndex={-1}
        className="mt-[clamp(1.5rem,2.6vw,2.25rem)] font-heading text-[clamp(2rem,4.4vw,3.5rem)] leading-[1.05] font-normal tracking-[0.03em] text-ink focus:outline-none"
      >
        Thank you, {firstName}.
      </h1>

      <p className="mt-[clamp(1.25rem,2vw,1.5rem)] max-w-[56ch] font-body text-[clamp(0.9375rem,1.05vw,1.0625rem)] leading-[1.85] text-ink-muted">
        Your order for the <span className="text-ink">{watch.name}</span> is with the maison. A
        client advisor confirms availability within one business day, and nothing is charged until
        you have spoken with them.
      </p>

      <div className="mt-[clamp(2rem,3vw,2.5rem)] border border-border bg-background-alt p-[clamp(1.25rem,3vw,2.25rem)]">
        <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="font-body text-[0.5625rem] tracking-[0.24em] text-ink-muted uppercase">
              Order reference
            </p>
            <p className="mt-1 font-serif text-[clamp(1.5rem,2.4vw,2rem)] tracking-[0.08em] text-ink">
              {order.reference}
            </p>
          </div>
          <div className="text-right">
            <p className="font-body text-[0.5625rem] tracking-[0.24em] text-ink-muted uppercase">
              Total
            </p>
            <p className="mt-1 font-serif text-[clamp(1.5rem,2.4vw,2rem)] text-gold oldstyle-nums">
              {formatPrice(watch.price)}
            </p>
          </div>
        </div>

        <dl className="divide-y divide-border/70 text-[0.8125rem]">
          <SummaryRow label="Piece" value={`${watch.name} · ${watch.ref}`} />
          <SummaryRow label="Delivery" value={order.delivery} />
          <SummaryRow label="Payment" value={order.payment} />
          <SummaryRow label="Confirmation sent to" value={order.email} />
        </dl>

        <p className="mt-5 font-body text-[0.5625rem] leading-relaxed tracking-[0.16em] text-ink-muted uppercase">
          Nothing has been charged · Keep this reference for your records
        </p>
      </div>

      <ol className="mt-[clamp(2rem,3.5vw,3rem)] grid gap-6 sm:grid-cols-3">
        {[
          {
            title: 'Confirmation',
            body: 'An advisor writes within one business day to confirm the piece and the delivery window.',
          },
          {
            title: 'Payment',
            body: 'A secure payment link or invoice follows once the piece is confirmed.',
          },
          {
            title: 'Handover',
            body: 'Insured dispatch within two business days of payment, or collection by appointment.',
          },
        ].map((step, index) => (
          <li key={step.title} className="border-t border-border pt-4">
            <p className="font-condensed text-[1.5rem] leading-none text-transparent [-webkit-text-stroke:1px_var(--gold)]">
              {String(index + 1).padStart(2, '0')}
            </p>
            <p className="mt-3 font-body text-[0.625rem] tracking-[0.22em] text-gold uppercase">
              {step.title}
            </p>
            <p className="mt-2 font-body text-[0.8125rem] leading-relaxed text-ink-muted">
              {step.body}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-[clamp(2rem,3.5vw,3rem)] flex flex-col gap-3 sm:flex-row">
        <Link to={`/watch/${watch.slug}`} style={ctaShape} className={`${ctaClass} sm:w-auto sm:px-10`}>
          Back to the piece
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
            <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </Link>
        <Link
          to="/collection"
          className="flex h-14 items-center justify-center border border-border px-8 font-body text-[0.6875rem] tracking-[0.24em] text-ink-muted uppercase transition-[color,border-color,font-weight] duration-300 hover:border-gold/50 hover:font-bold hover:text-ink focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
        >
          View the collection
        </Link>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Small pieces                                                               */
/* -------------------------------------------------------------------------- */

function FormSection({
  step,
  title,
  description,
  children,
}: {
  step: string
  title: string
  description: string
  children: ReactNode
}) {
  const id = `${title.toLowerCase().replace(/\s+/g, '-')}-heading`

  return (
    <div>
      <div className="flex items-baseline gap-4 border-b border-border pb-3">
        <span
          aria-hidden="true"
          className="font-condensed text-[1.5rem] leading-none text-transparent [-webkit-text-stroke:1px_var(--gold)]"
        >
          {step}
        </span>
        <h2
          id={id}
          className="font-body text-[0.6875rem] tracking-[0.24em] text-ink uppercase"
        >
          {title}
        </h2>
      </div>
      <p className="mt-4 max-w-[54ch] font-body text-[0.8125rem] leading-relaxed text-ink-muted">
        {description}
      </p>
      {children}
    </div>
  )
}

function Field({
  label,
  name,
  type = 'text',
  autoComplete,
  required,
  className = '',
}: {
  label: string
  name: string
  type?: string
  autoComplete?: string
  required?: boolean
  className?: string
}) {
  return (
    <label className={`block ${className}`}>
      <span className="font-body text-[0.625rem] tracking-[0.22em] text-ink-muted uppercase">
        {label}
        {required && <span className="ml-1 text-gold">*</span>}
      </span>
      <input
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className={fieldClass}
      />
    </label>
  )
}

function ChoiceCard({
  name,
  value,
  label,
  detail,
  checked,
  onSelect,
}: {
  name: string
  value: string
  label: string
  detail: string
  checked: boolean
  onSelect: () => void
}) {
  const detailId = `${name}-${value}-detail`

  return (
    <label
      className={`flex cursor-pointer items-start gap-3 border p-4 transition-[border-color,background-color] duration-300 focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-gold motion-reduce:transition-none ${
        checked ? 'border-gold/70 bg-gold/[0.06]' : 'border-border hover:border-gold/40'
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onSelect}
        aria-describedby={detailId}
        className="sr-only"
      />
      <span
        aria-hidden="true"
        className={`mt-[0.2rem] flex h-3.5 w-3.5 shrink-0 items-center justify-center border transition-colors duration-300 ${
          checked ? 'border-gold' : 'border-ink-muted/50'
        }`}
      >
        {checked && <span className="h-1.5 w-1.5 rotate-45 bg-gold" />}
      </span>
      <span>
        <span
          className={`block font-body text-[0.6875rem] tracking-[0.2em] uppercase transition-colors duration-300 ${
            checked ? 'text-gold' : 'text-ink'
          }`}
        >
          {label}
        </span>
        <span
          id={detailId}
          className="mt-1.5 block font-body text-[0.8125rem] leading-relaxed text-ink-muted"
        >
          {detail}
        </span>
      </span>
    </label>
  )
}

function SummaryRow({
  label,
  value,
  highlight = false,
}: {
  label: string
  value: string
  highlight?: boolean
}) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-3">
      <dt className="font-body text-[0.5625rem] tracking-[0.2em] text-ink-muted uppercase">
        {label}
      </dt>
      <dd
        className={`text-right font-body text-[0.8125rem] break-words ${
          highlight ? 'text-gold' : 'text-ink'
        }`}
      >
        {value}
      </dd>
    </div>
  )
}
