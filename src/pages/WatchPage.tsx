import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useRef, useState } from 'react'
import { Link, useParams } from 'react-router'
import { EnquiryDialog } from '../components/product/EnquiryDialog'
import { HairlineAccordion, type AccordionItem } from '../components/product/HairlineAccordion'
import { OfferPanel } from '../components/product/OfferPanel'
import { RecentlyViewed } from '../components/product/RecentlyViewed'
import { RelatedPieces } from '../components/product/RelatedPieces'
import { ShareButton } from '../components/product/ShareButton'
import { StickyOrderBar } from '../components/product/StickyOrderBar'
import { WatchGallery } from '../components/product/WatchGallery'
import { WatchViewMedia } from '../components/product/WatchViewMedia'
import { WishlistButton } from '../components/product/WishlistButton'
import { formatPrice, getWatch, isOnOffer, type StudyKind } from '../data/watches'
import { easeOut } from '../lib/motion'
import { NotFound } from './NotFound'

/** Maps a chapter title to the study that best illustrates it. */
function studyForChapter(title: string): StudyKind | null {
  const label = title.toLowerCase()
  if (label.includes('dial') || label.includes('display')) return 'dial'
  if (label.includes('movement') || label.includes('module') || label.includes('calibre')) {
    return 'detail'
  }
  if (label.includes('case') || label.includes('stone') || label.includes('bracelet')) {
    return 'case'
  }
  return null
}

/** Product page for one piece: gallery, offer, enquiry, chapters and details. */
export function WatchPage() {
  const { slug } = useParams()
  const watch = getWatch(slug)
  const [enquiryOpen, setEnquiryOpen] = useState(false)
  const [chapter, setChapter] = useState(0)
  const reduceMotion = useReducedMotion()
  const ctaRef = useRef<HTMLDivElement>(null)
  const closeEnquiry = useCallback(() => setEnquiryOpen(false), [setEnquiryOpen])

  if (!watch) return <NotFound />

  const onOffer = isOnOffer(watch)
  /* The imagery follows the story: dial plate for the dial, movement for the
     calibre, cross-section for the case. */
  const chapterStudy = studyForChapter(watch.chapters[chapter]?.title ?? '')
  const chapterView =
    watch.views.find((view) => view.study === chapterStudy) ??
    watch.views[(chapter + 1) % watch.views.length]

  const specs = [
    { label: 'Case', value: watch.specs.case },
    { label: 'Movement', value: watch.specs.movement },
    { label: 'Water resistance', value: watch.specs.waterResistance },
    { label: 'Power reserve', value: watch.specs.powerReserve },
  ]

  const accordions: AccordionItem[] = [
    {
      id: 'details',
      title: 'Details',
      content: (
        <div>
          <dl>
            {specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-baseline justify-between gap-6 border-b border-border/70 py-2.5 first:pt-0"
              >
                <dt className="font-body text-[0.625rem] tracking-[0.2em] text-ink-muted uppercase">
                  {spec.label}
                </dt>
                <dd className="text-right font-body text-[0.875rem] text-ink">{spec.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 font-body text-[0.625rem] tracking-[0.18em] text-gold uppercase">
            REF. {watch.ref} · {watch.finish} · {watch.dialColor} dial
          </p>
        </div>
      ),
    },
    {
      id: 'shipping',
      title: 'Shipping & returns',
      content: (
        <div className="space-y-3">
          <p>
            Complimentary insured delivery worldwide, dispatched within two business days. Each
            piece travels in a signed AURUM case and is handed over by appointment.
          </p>
          <p>
            Returns are accepted within 14 days of delivery, unworn and with the seals intact. A
            client advisor arranges collection and refund personally.
          </p>
        </div>
      ),
    },
    {
      id: 'warranty',
      title: 'Warranty & care',
      content: (
        <div className="space-y-3">
          <p>
            Every piece carries a five-year international warranty covering the movement and
            manufacturing. Servicing is recommended every five to seven years and is carried out by
            the atelier that assembled it.
          </p>
          <p>
            Keep the watch away from strong magnets, rinse it with fresh water after salt water, and
            store it in its case. A soft, dry cloth is all the case needs.
          </p>
        </div>
      ),
    },
  ]

  return (
    <>
      <section
        aria-labelledby="watch-heading"
        className="bg-background pt-[clamp(2rem,4vw,4rem)] pb-[clamp(4rem,7vw,7rem)]"
      >
        <div className="container-site">
          <div className="flex items-center justify-between gap-6">
            <Link
              to="/collection"
              className="group inline-flex min-h-11 items-center gap-3 font-body text-[0.6875rem] tracking-[0.26em] text-ink-muted uppercase transition-colors duration-300 hover:text-gold"
            >
              <span
                aria-hidden="true"
                className="h-px w-8 origin-left bg-gold transition-transform duration-300 ease-out group-hover:scale-x-125"
              />
              Collection
            </Link>
            <p className="hidden font-body text-[0.625rem] tracking-[0.26em] text-ink-muted uppercase sm:block">
              AURUM · 2026
            </p>
          </div>

          <div className="mt-[clamp(2rem,3.4vw,3.75rem)] grid gap-[clamp(2.5rem,4.5vw,5rem)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
            <div className="lg:sticky lg:top-[calc(var(--header-height)+1.5rem)]">
              <WatchGallery watch={watch} />
            </div>

            <div>
              <p className="flex items-center gap-4 font-body text-[0.6875rem] tracking-[0.26em] text-gold uppercase">
                <span aria-hidden="true" className="h-px w-10 bg-gold" />
                {watch.brand} · Swiss made
              </p>

              <h1
                id="watch-heading"
                className="mt-[clamp(1rem,1.6vw,1.5rem)] font-serif text-[clamp(2.5rem,4.4vw,4.25rem)] leading-[1.02] font-medium tracking-[0.05em] text-ink"
              >
                {watch.name}
              </h1>

              <p className="mt-3 font-serif text-[clamp(1.125rem,1.5vw,1.5rem)] leading-snug text-ink-muted italic">
                {watch.tagline}
              </p>

              <div className="mt-[clamp(1.25rem,2vw,1.75rem)] border-y border-border py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-4">
                  <p className="font-body text-[0.75rem] tracking-[0.22em] text-ink-muted uppercase">
                    REF. {watch.ref} · {watch.material}
                  </p>
                  {!onOffer && (
                    <p className="font-serif text-[clamp(1.75rem,2.6vw,2.75rem)] leading-none tracking-[0.05em] text-gold oldstyle-nums">
                      {formatPrice(watch.price)}
                    </p>
                  )}
                </div>
              </div>

              <OfferPanel watch={watch} />

              <p className="mt-[clamp(1.25rem,2vw,1.75rem)] max-w-[46ch] font-body text-[clamp(0.9375rem,1.05vw,1.0625rem)] leading-relaxed text-ink-muted">
                {watch.description}
              </p>

              <ul className="mt-[clamp(1.5rem,2.4vw,2rem)] space-y-3">
                {watch.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-[0.45rem] block h-1.5 w-1.5 shrink-0 rotate-45 bg-gold"
                    />
                    <span className="font-body text-[0.875rem] leading-relaxed text-ink">
                      {highlight}
                    </span>
                  </li>
                ))}
              </ul>

              <div ref={ctaRef} className="mt-[clamp(2rem,3vw,2.75rem)]">
                <Link
                  to={`/watch/${watch.slug}/order`}
                  style={{ borderRadius: '1.75rem 0 2.25rem 0 / 1.75rem 0 2.5rem 0' }}
                  className="flex h-14 w-full items-center justify-center gap-3 bg-gold px-6 font-body text-[clamp(0.625rem,0.9vw,0.6875rem)] font-medium tracking-[0.22em] text-ink-on-gold uppercase transition-[color,background-color,font-weight] duration-300 hover:bg-gold-hover hover:font-bold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
                >
                  Order this piece
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                    <path d="M4 12h15M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.4" />
                  </svg>
                </Link>

                <div className="mt-3 grid grid-cols-2 gap-3">
                  <WishlistButton watch={watch} />
                  <ShareButton />
                </div>

                <button
                  type="button"
                  onClick={() => setEnquiryOpen(true)}
                  className="mx-auto mt-2 flex min-h-11 items-center justify-center gap-2 px-2 font-body text-[0.625rem] tracking-[0.18em] text-ink-muted uppercase transition-[color,font-weight] duration-300 hover:font-bold hover:text-gold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:transition-none"
                >
                  Or request a private viewing
                </button>
              </div>

              <p className="mt-4 font-body text-[0.625rem] tracking-[0.18em] text-ink-muted uppercase">
                Complimentary insured delivery · Five-year warranty
              </p>

              <div className="mt-[clamp(2rem,3vw,3rem)]">
                <HairlineAccordion items={accordions} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="chapters-heading"
        className="border-t border-border bg-background-alt pt-[clamp(3.5rem,6vw,6rem)] pb-[clamp(4rem,6.5vw,6.5rem)]"
      >
        <div className="container-site">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="flex items-center gap-4 font-body text-[0.6875rem] tracking-[0.26em] text-gold uppercase">
                <span aria-hidden="true" className="h-px w-10 bg-gold" />
                The making
              </p>
              <h2
                id="chapters-heading"
                className="mt-4 font-serif text-[clamp(1.875rem,3.2vw,3.25rem)] leading-[1.05] font-medium tracking-[0.04em] text-ink"
              >
                Inside the {watch.name}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={`Chapters about the ${watch.name}`}
              className="flex max-w-full gap-[clamp(0.75rem,2.4vw,2.25rem)] overflow-x-auto border-b border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {watch.chapters.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={chapter === index}
                  onClick={() => setChapter(index)}
                  className={`relative flex min-h-11 shrink-0 items-end pb-3 font-body text-[0.6875rem] tracking-[0.2em] whitespace-nowrap uppercase transition-colors duration-300 ${
                    chapter === index ? 'text-gold' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {item.title}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 -bottom-px h-px origin-left bg-gold transition-transform duration-300 ease-out ${
                      chapter === index ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="mt-[clamp(2.5rem,4.5vw,4.5rem)] grid gap-[clamp(2rem,4vw,4rem)] lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-center">
            <div className="relative">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={`${watch.slug}-${chapter}`}
                  initial={reduceMotion ? false : { opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.45, ease: easeOut }}
                  className="relative"
                >
                  <WatchViewMedia
                    watch={watch}
                    view={chapterView}
                    sizes="(min-width: 1024px) 36vw, 92vw"
                    className="aspect-[4/5] w-full border border-border"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 border-t border-border/70 bg-background/75 px-4 py-3 backdrop-blur-sm">
                    <span className="font-body text-[0.5625rem] tracking-[0.26em] text-gold uppercase">
                      Plate {String(chapter + 1).padStart(2, '0')}
                    </span>
                    <span className="truncate font-body text-[0.5625rem] tracking-[0.2em] text-ink-muted uppercase">
                      {watch.name}
                    </span>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-8 -left-3 -z-10 font-condensed text-[clamp(4rem,8vw,6.5rem)] leading-none text-transparent select-none [-webkit-text-stroke:1px_var(--border)]"
              >
                {String(chapter + 1).padStart(2, '0')}
              </span>
            </div>

            <div className="relative min-h-[12rem]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={watch.chapters[chapter].title}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.45, ease: easeOut }}
                >
                  <p className="font-body text-[0.5625rem] tracking-[0.28em] text-gold uppercase">
                    Chapter {String(chapter + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-4 font-serif text-[clamp(1.5rem,2.2vw,2.25rem)] leading-tight font-medium tracking-[0.04em] text-ink">
                    {watch.chapters[chapter].title}
                  </h3>
                  <p className="mt-5 max-w-[58ch] font-body text-[clamp(0.9375rem,1.05vw,1.0625rem)] leading-[1.9] text-ink-muted">
                    {watch.chapters[chapter].body}
                  </p>
                  <p className="mt-8 font-body text-[0.625rem] tracking-[0.22em] text-gold uppercase">
                    {watch.ref} · {watch.material} · {watch.specs.case}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <RecentlyViewed key={watch.slug} current={watch} />
      <RelatedPieces watch={watch} />

      <StickyOrderBar watch={watch} anchorRef={ctaRef} />

      <EnquiryDialog watch={watch} open={enquiryOpen} onClose={closeEnquiry} />
    </>
  )
}
