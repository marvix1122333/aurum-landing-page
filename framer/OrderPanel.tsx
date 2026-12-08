import { addPropertyControls, ControlType } from 'framer'
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import {
  Arrow,
  imageSrc,
  themeControls,
  themeVars,
  useAurumStyles,
  WatchDial,
} from './kit.tsx'
import type { ImageValue, ThemeProps } from './kit.tsx'

type Option = { title?: string; detail?: string }

type OrderPiece = {
  name?: string
  ref?: string
  meta?: string
  price?: string
  image?: ImageValue
}

type OrderPanelProps = ThemeProps & {
  eyebrow?: string
  titleLine1?: string
  titleLine2?: string
  intro?: string
  piece?: OrderPiece
  deliveryOptions?: Option[]
  paymentOptions?: Option[]
  showPhone?: boolean
  showAddress?: boolean
  showNotes?: boolean
  submitLabel?: string
  summaryTitle?: string
  summaryNote?: string
  conciergeCopy?: string
  conciergeEmail?: string
  successTitle?: string
  successIntro?: string
  successNote?: string
  continueLabel?: string
  continueHref?: string
  resetLabel?: string
}

type FormState = {
  name: string
  email: string
  phone: string
  street: string
  city: string
  postal: string
  country: string
  notes: string
}

const emptyForm: FormState = {
  name: '',
  email: '',
  phone: '',
  street: '',
  city: '',
  postal: '',
  country: 'Switzerland',
  notes: '',
}

const defaultDelivery: Option[] = [
  { title: 'Insured courier', detail: 'Complimentary, fully insured and tracked, 2–4 working days.' },
  { title: 'Boutique collection', detail: 'Collect in Geneva or Zurich by private appointment.' },
]

const defaultPayment: Option[] = [
  { title: 'Bank transfer', detail: 'Details are sent with your confirmation. No payment is taken here.' },
  { title: 'Card on collection', detail: 'Settle in the boutique when the piece is handed over.' },
  { title: 'Arrange with concierge', detail: 'Your concierge will call to agree the most discreet method.' },
]

function makeReference() {
  const year = new Date().getFullYear()
  const token = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `AU-${year}-${token}`
}

/**
 * The single-piece reservation flow. Details, delivery and payment preference
 * on the left, a sticky summary on the right; submitting confirms in place with
 * an order reference. No payment is taken online.
 */
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 */
export default function OrderPanel(props: OrderPanelProps) {
  useAurumStyles()

  const {
    eyebrow = 'Private order',
    titleLine1 = 'Reserve your piece',
    titleLine2 = 'in three quiet steps',
    intro = 'Tell us where the piece should go and how you would like to settle it. A concierge confirms every reservation personally, usually within one working day.',
    piece = {
      name: 'Rose Gold Black-Dial Minimalist',
      ref: 'AU-001',
      meta: '18k Rose Gold · Black dial',
      price: 'CHF 14,200',
    },
    deliveryOptions = defaultDelivery,
    paymentOptions = defaultPayment,
    showPhone = true,
    showAddress = true,
    showNotes = true,
    submitLabel = 'Place reservation',
    summaryTitle = 'Order summary',
    summaryNote = 'No payment is taken online. Taxes and duties are included.',
    conciergeCopy = 'Your concierge can hold the piece while you decide.',
    conciergeEmail = 'concierge@aurum.example',
    successTitle = 'Your reservation is with us.',
    successIntro = 'A concierge will confirm the piece, the delivery and the payment method with you personally. Nothing has been charged.',
    successNote = 'Keep your reference — quote it in any message to the maison.',
    continueLabel = 'Continue exploring',
    continueHref = '/collection',
    resetLabel = 'Place another reservation',
  } = props

  const [form, setForm] = useState<FormState>(emptyForm)
  const [delivery, setDelivery] = useState(0)
  const [payment, setPayment] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [orderRef, setOrderRef] = useState('')
  const [error, setError] = useState('')
  const pieceImage = imageSrc(piece.image)
  const deliveryTitle = deliveryOptions[delivery]?.title || deliveryOptions[0]?.title || 'Delivery'
  const paymentTitle = paymentOptions[payment]?.title || paymentOptions[0]?.title || 'Payment'

  function update(key: keyof FormState) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setForm((current) => ({ ...current, [key]: event.target.value }))
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const missingCore = !form.name.trim() || !form.email.includes('@')
    const missingAddress =
      showAddress && (!form.street.trim() || !form.city.trim() || !form.postal.trim())

    if (missingCore || missingAddress) {
      setError('Please complete your name, a valid email and the delivery address.')
      return
    }

    setError('')
    setOrderRef(makeReference())
    setSubmitted(true)
  }

  function reset() {
    setForm(emptyForm)
    setDelivery(0)
    setPayment(0)
    setSubmitted(false)
    setOrderRef('')
    setError('')
  }

  return (
    <section className="aurum-root aurum-order" style={themeVars(props)} aria-labelledby="aurum-order-title">
      <div className="aurum-container">
        {!submitted ? (
          <>
            <div className="aurum-order__head">
              <p className="aurum-eyebrow" style={{ margin: 0 }}>
                {eyebrow}
              </p>
              <h1 id="aurum-order-title" className="aurum-order__title">
                {titleLine1}
                <em>{titleLine2}</em>
              </h1>
              <p className="aurum-order__intro">{intro}</p>
            </div>

            <div className="aurum-order__grid">
              <form className="aurum-form" onSubmit={handleSubmit} noValidate>
                <section>
                  <div className="aurum-form__section-head">
                    <span className="aurum-form__step">01</span>
                    <span className="aurum-form__title">Your details</span>
                  </div>
                  <p className="aurum-form__desc">
                    We use these only to confirm the reservation and arrange delivery.
                  </p>
                  <div className="aurum-form__grid">
                    <label className="aurum-field">
                      <span className="aurum-field__label">
                        Full name<span className="aurum-field__required">*</span>
                      </span>
                      <input
                        type="text"
                        value={form.name}
                        onChange={update('name')}
                        autoComplete="name"
                        placeholder="Alexandra Meier"
                        required
                      />
                    </label>
                    <label className="aurum-field">
                      <span className="aurum-field__label">
                        Email<span className="aurum-field__required">*</span>
                      </span>
                      <input
                        type="email"
                        value={form.email}
                        onChange={update('email')}
                        autoComplete="email"
                        placeholder="you@example.com"
                        required
                      />
                    </label>
                    {showPhone && (
                      <label className="aurum-field aurum-form__span">
                        <span className="aurum-field__label">Telephone</span>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={update('phone')}
                          autoComplete="tel"
                          placeholder="+41 22 000 00 00"
                        />
                      </label>
                    )}
                  </div>
                </section>

                <section>
                  <div className="aurum-form__section-head">
                    <span className="aurum-form__step">02</span>
                    <span className="aurum-form__title">Delivery</span>
                  </div>
                  <div className="aurum-choices">
                    {deliveryOptions.map((option, optionIndex) => {
                      const active = delivery === optionIndex
                      return (
                        <label key={`${option.title}-${optionIndex}`} className="aurum-choice" data-active={active}>
                          <input
                            type="radio"
                            name="aurum-delivery"
                            checked={active}
                            onChange={() => setDelivery(optionIndex)}
                          />
                          <span aria-hidden="true" className="aurum-choice__mark">
                            {active && <span className="aurum-choice__dot" />}
                          </span>
                          <span>
                            <span className="aurum-choice__label">{option.title}</span>
                            <span className="aurum-choice__detail">{option.detail}</span>
                          </span>
                        </label>
                      )
                    })}
                  </div>

                  {showAddress && (
                    <div className="aurum-form__grid">
                      <label className="aurum-field aurum-form__span">
                        <span className="aurum-field__label">
                          Address<span className="aurum-field__required">*</span>
                        </span>
                        <input
                          type="text"
                          value={form.street}
                          onChange={update('street')}
                          autoComplete="street-address"
                          placeholder="Rue du Rhône 12"
                          required
                        />
                      </label>
                      <label className="aurum-field">
                        <span className="aurum-field__label">
                          City<span className="aurum-field__required">*</span>
                        </span>
                        <input
                          type="text"
                          value={form.city}
                          onChange={update('city')}
                          autoComplete="address-level2"
                          placeholder="Geneva"
                          required
                        />
                      </label>
                      <label className="aurum-field">
                        <span className="aurum-field__label">
                          Postal code<span className="aurum-field__required">*</span>
                        </span>
                        <input
                          type="text"
                          value={form.postal}
                          onChange={update('postal')}
                          autoComplete="postal-code"
                          placeholder="1204"
                          required
                        />
                      </label>
                      <label className="aurum-field aurum-form__span">
                        <span className="aurum-field__label">Country</span>
                        <input
                          type="text"
                          value={form.country}
                          onChange={update('country')}
                          autoComplete="country-name"
                        />
                      </label>
                    </div>
                  )}

                  {showNotes && (
                    <div className="aurum-form__grid">
                      <label className="aurum-field aurum-form__span">
                        <span className="aurum-field__label">Notes for the concierge</span>
                        <textarea
                          rows={3}
                          value={form.notes}
                          onChange={update('notes')}
                          placeholder="Engraving, preferred date, anything else…"
                        />
                      </label>
                    </div>
                  )}
                </section>

                <section>
                  <div className="aurum-form__section-head">
                    <span className="aurum-form__step">03</span>
                    <span className="aurum-form__title">Payment preference</span>
                  </div>
                  <p className="aurum-form__desc">
                    No payment is taken online. Choose how you would like to settle once the piece is confirmed.
                  </p>
                  <div className="aurum-choices">
                    {paymentOptions.map((option, optionIndex) => {
                      const active = payment === optionIndex
                      return (
                        <label key={`${option.title}-${optionIndex}`} className="aurum-choice" data-active={active}>
                          <input
                            type="radio"
                            name="aurum-payment"
                            checked={active}
                            onChange={() => setPayment(optionIndex)}
                          />
                          <span aria-hidden="true" className="aurum-choice__mark">
                            {active && <span className="aurum-choice__dot" />}
                          </span>
                          <span>
                            <span className="aurum-choice__label">{option.title}</span>
                            <span className="aurum-choice__detail">{option.detail}</span>
                          </span>
                        </label>
                      )
                    })}
                  </div>
                </section>

                {error && (
                  <p className="aurum-form__error" role="alert">
                    {error}
                  </p>
                )}

                <div className="aurum-form__actions">
                  <button type="submit" className="aurum-btn aurum-btn--gold">
                    <span>{submitLabel}</span>
                    <Arrow />
                  </button>
                  <p style={{ fontSize: '0.5625rem', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--aurum-muted)' }}>
                    {summaryNote}
                  </p>
                </div>
              </form>

              <aside className="aurum-summary" aria-label={summaryTitle}>
                <div className="aurum-summary__head">
                  <span className="aurum-summary__title">{summaryTitle}</span>
                  <span className="aurum-summary__ref">REF. {piece.ref}</span>
                </div>

                <div className="aurum-summary__piece">
                  <div className="aurum-summary__thumb">
                    {pieceImage ? <img src={pieceImage} alt={piece.name || 'Selected piece'} /> : <WatchDial label="AURUM" />}
                  </div>
                  <div>
                    <p className="aurum-summary__name">{piece.name}</p>
                    <p className="aurum-summary__meta">{piece.meta}</p>
                  </div>
                </div>

                <dl className="aurum-summary__rows">
                  <div className="aurum-summary__row">
                    <dt>Delivery</dt>
                    <dd>{deliveryTitle}</dd>
                  </div>
                  <div className="aurum-summary__row">
                    <dt>Payment</dt>
                    <dd>{paymentTitle}</dd>
                  </div>
                  <div className="aurum-summary__row aurum-summary__row--gold">
                    <dt>Piece</dt>
                    <dd>{piece.price}</dd>
                  </div>
                </dl>

                <div className="aurum-summary__total">
                  <span className="aurum-summary__total-label">Total</span>
                  <span className="aurum-summary__total-value">{piece.price}</span>
                </div>

                <p className="aurum-summary__note">{summaryNote}</p>

                <div className="aurum-summary__concierge">
                  <p>Prefer to speak with us?</p>
                  <small>
                    {conciergeCopy}{' '}
                    <a href={`mailto:${conciergeEmail}`}>{conciergeEmail}</a>
                  </small>
                </div>
              </aside>
            </div>
          </>
        ) : (
          <div className="aurum-receipt">
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <span className="aurum-receipt__mark">✓</span>
              <span className="aurum-receipt__eyebrow">Reservation received</span>
            </div>

            <h1 id="aurum-order-title" className="aurum-receipt__title">
              {successTitle}
            </h1>
            <p className="aurum-receipt__intro">{successIntro}</p>

            <div className="aurum-receipt__card">
              <div className="aurum-receipt__head">
                <div>
                  <p className="aurum-receipt__label">Order reference</p>
                  <p className="aurum-receipt__ref">{orderRef}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <p className="aurum-receipt__label">Total</p>
                  <p className="aurum-receipt__total">{piece.price}</p>
                </div>
              </div>

              <div className="aurum-receipt__steps">
                <div className="aurum-receipt__step">
                  <p className="aurum-receipt__step-num">01</p>
                  <p className="aurum-receipt__step-title">Confirmation</p>
                  <p className="aurum-receipt__step-body">
                    A concierge writes to {form.email || 'you'} within one working day to confirm the piece.
                  </p>
                </div>
                <div className="aurum-receipt__step">
                  <p className="aurum-receipt__step-num">02</p>
                  <p className="aurum-receipt__step-title">Settlement</p>
                  <p className="aurum-receipt__step-body">
                    {paymentTitle} — agreed personally, never charged automatically.
                  </p>
                </div>
                <div className="aurum-receipt__step">
                  <p className="aurum-receipt__step-num">03</p>
                  <p className="aurum-receipt__step-title">Delivery</p>
                  <p className="aurum-receipt__step-body">
                    {deliveryTitle}, fully insured. {successNote}
                  </p>
                </div>
              </div>
            </div>

            <div className="aurum-receipt__actions">
              <a className="aurum-btn aurum-btn--gold" href={continueHref}>
                <span>{continueLabel}</span>
                <Arrow />
              </a>
              <button type="button" className="aurum-btn aurum-btn--bare" onClick={reset}>
                {resetLabel}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

OrderPanel.defaultProps = {
  eyebrow: 'Private order',
  titleLine1: 'Reserve your piece',
  titleLine2: 'in three quiet steps',
  intro:
    'Tell us where the piece should go and how you would like to settle it. A concierge confirms every reservation personally, usually within one working day.',
  piece: {
    name: 'Rose Gold Black-Dial Minimalist',
    ref: 'AU-001',
    meta: '18k Rose Gold · Black dial',
    price: 'CHF 14,200',
  },
  deliveryOptions: defaultDelivery,
  paymentOptions: defaultPayment,
  showPhone: true,
  showAddress: true,
  showNotes: true,
  submitLabel: 'Place reservation',
  summaryTitle: 'Order summary',
  summaryNote: 'No payment is taken online. Taxes and duties are included.',
  conciergeCopy: 'Your concierge can hold the piece while you decide.',
  conciergeEmail: 'concierge@aurum.example',
  successTitle: 'Your reservation is with us.',
  successIntro:
    'A concierge will confirm the piece, the delivery and the payment method with you personally. Nothing has been charged.',
  successNote: 'Keep your reference — quote it in any message to the maison.',
  continueLabel: 'Continue exploring',
  continueHref: '/collection',
  resetLabel: 'Place another reservation',
}

addPropertyControls(OrderPanel, {
  eyebrow: { type: ControlType.String, title: 'Eyebrow', defaultValue: 'Private order' },
  titleLine1: { type: ControlType.String, title: 'Title line 1', defaultValue: 'Reserve your piece' },
  titleLine2: { type: ControlType.String, title: 'Title line 2', defaultValue: 'in three quiet steps' },
  intro: {
    type: ControlType.String,
    title: 'Intro',
    displayTextArea: true,
    defaultValue:
      'Tell us where the piece should go and how you would like to settle it. A concierge confirms every reservation personally, usually within one working day.',
  },
  piece: {
    type: ControlType.Object,
    title: 'Piece',
    controls: {
      image: { type: ControlType.ResponsiveImage, title: 'Image' },
      name: { type: ControlType.String, title: 'Name', defaultValue: 'Rose Gold Black-Dial Minimalist' },
      ref: { type: ControlType.String, title: 'Reference', defaultValue: 'AU-001' },
      meta: { type: ControlType.String, title: 'Meta', defaultValue: '18k Rose Gold · Black dial' },
      price: { type: ControlType.String, title: 'Price', defaultValue: 'CHF 14,200' },
    },
  },
  deliveryOptions: {
    type: ControlType.Array,
    title: 'Delivery options',
    maxCount: 4,
    control: {
      type: ControlType.Object,
      controls: {
        title: { type: ControlType.String, title: 'Title', defaultValue: 'Insured courier' },
        detail: {
          type: ControlType.String,
          title: 'Detail',
          defaultValue: 'Complimentary, fully insured and tracked, 2–4 working days.',
        },
      },
    },
    defaultValue: defaultDelivery,
  },
  paymentOptions: {
    type: ControlType.Array,
    title: 'Payment options',
    maxCount: 5,
    control: {
      type: ControlType.Object,
      controls: {
        title: { type: ControlType.String, title: 'Title', defaultValue: 'Bank transfer' },
        detail: {
          type: ControlType.String,
          title: 'Detail',
          defaultValue: 'Details are sent with your confirmation. No payment is taken here.',
        },
      },
    },
    defaultValue: defaultPayment,
  },
  showPhone: { type: ControlType.Boolean, title: 'Phone field', defaultValue: true },
  showAddress: { type: ControlType.Boolean, title: 'Address fields', defaultValue: true },
  showNotes: { type: ControlType.Boolean, title: 'Notes field', defaultValue: true },
  submitLabel: { type: ControlType.String, title: 'Submit label', defaultValue: 'Place reservation' },
  summaryTitle: { type: ControlType.String, title: 'Summary title', defaultValue: 'Order summary' },
  summaryNote: {
    type: ControlType.String,
    title: 'Summary note',
    defaultValue: 'No payment is taken online. Taxes and duties are included.',
  },
  conciergeCopy: {
    type: ControlType.String,
    title: 'Concierge copy',
    defaultValue: 'Your concierge can hold the piece while you decide.',
  },
  conciergeEmail: { type: ControlType.String, title: 'Concierge email', defaultValue: 'concierge@aurum.example' },
  successTitle: { type: ControlType.String, title: 'Success title', defaultValue: 'Your reservation is with us.' },
  successIntro: {
    type: ControlType.String,
    title: 'Success intro',
    displayTextArea: true,
    defaultValue:
      'A concierge will confirm the piece, the delivery and the payment method with you personally. Nothing has been charged.',
  },
  successNote: {
    type: ControlType.String,
    title: 'Success note',
    defaultValue: 'Keep your reference — quote it in any message to the maison.',
  },
  continueLabel: { type: ControlType.String, title: 'Continue label', defaultValue: 'Continue exploring' },
  continueHref: { type: ControlType.String, title: 'Continue link', defaultValue: '/collection' },
  resetLabel: { type: ControlType.String, title: 'Reset label', defaultValue: 'Place another reservation' },
  ...themeControls,
})
