import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router'
import { CatalogueCard } from '../components/ui/CatalogueCard'
import { getWatch } from '../data/watches'
import { collectionStagger, eyebrowText, fadeUpSoft, lineGrow } from '../lib/motion'
import { useWishlist } from '../lib/wishlist'

/**
 * The destination for saved pieces. The wishlist is kept in localStorage, so
 * this page is the one place a visitor can see, revisit or clear everything
 * they have marked while browsing.
 */
export function WishlistPage() {
  const { slugs, count, clear } = useWishlist()
  const reduceMotion = useReducedMotion()

  const saved = slugs
    .map((slug) => getWatch(slug))
    .filter((watch): watch is NonNullable<typeof watch> => Boolean(watch))

  return (
    <section
      aria-labelledby="wishlist-heading"
      className="relative overflow-hidden bg-background pt-[clamp(3rem,5.5vw,6rem)] pb-[clamp(4rem,7vw,8rem)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 70% at 88% 0%, color-mix(in srgb, var(--glow) 20%, transparent), transparent 70%)',
        }}
      />

      <div className="container-site relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-[clamp(1rem,2vw,2rem)] right-[clamp(1.5rem,6.94vw,7.5rem)] hidden select-none lg:block"
        >
          <span
            className="block font-condensed text-[clamp(8rem,13vw,12rem)] leading-[0.8] text-transparent"
            style={{ WebkitTextStroke: '1px var(--border)' }}
          >
            {String(count).padStart(2, '0')}
          </span>
        </div>

        <motion.div
          variants={collectionStagger}
          initial={reduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="flex items-center"
        >
          <motion.span
            aria-hidden="true"
            variants={lineGrow}
            className="h-px w-[clamp(2rem,2.72vw,2.94rem)] origin-left bg-gold"
          />
          <motion.p
            variants={eyebrowText}
            className="ml-[clamp(1rem,1.45vw,1.55rem)] font-body text-[clamp(0.6875rem,0.78vw,0.8125rem)] tracking-[0.24em] text-gold uppercase"
          >
            Your saved pieces
          </motion.p>
          <motion.span
            variants={eyebrowText}
            className="ml-[clamp(0.75rem,1.16vw,1.25rem)] hidden font-body text-[clamp(0.75rem,0.81vw,0.875rem)] text-ink-muted sm:inline"
          >
            {count} {count === 1 ? 'reference' : 'references'}
          </motion.span>
        </motion.div>

        <motion.h1
          id="wishlist-heading"
          variants={fadeUpSoft}
          initial={reduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="mt-[clamp(1.5rem,2.6vw,2.75rem)] max-w-[18ch] font-heading text-[clamp(2rem,5.4vw,5.5rem)] leading-[0.98] font-normal tracking-[0.03em] text-ink"
        >
          Pieces to
          <span className="block text-transparent [-webkit-text-stroke:0.014em_var(--gold)]">
            return to.
          </span>
        </motion.h1>

        <motion.div
          variants={fadeUpSoft}
          initial={reduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="mt-[clamp(1.5rem,2.4vw,2.5rem)] flex flex-col gap-6 border-b border-border pb-[clamp(1.5rem,2.4vw,2rem)] sm:flex-row sm:items-end sm:justify-between"
        >
          <p className="max-w-[54ch] font-body text-[clamp(0.9375rem,1.05vw,1.0625rem)] leading-[1.85] text-ink-muted">
            A private shortlist, held in this browser. Nothing is reserved until an advisor
            confirms the piece with you.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              to="/collection"
              className="inline-flex min-h-11 items-center gap-3 font-body text-[0.6875rem] tracking-[0.22em] text-ink-muted uppercase transition-[color,font-weight] duration-300 hover:font-bold hover:text-gold focus-visible:font-bold motion-reduce:transition-none"
            >
              <span aria-hidden="true" className="h-px w-8 bg-gold" />
              Continue browsing
            </Link>
            {count > 0 && (
              <button
                type="button"
                onClick={clear}
                className="inline-flex min-h-11 items-center gap-2 font-body text-[0.6875rem] tracking-[0.22em] text-gold uppercase transition-[color,font-weight] duration-300 hover:font-bold hover:text-gold-light focus-visible:font-bold motion-reduce:transition-none"
              >
                Clear list
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-3 w-3">
                  <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            )}
          </div>
        </motion.div>

        {saved.length > 0 ? (
          <motion.div
            variants={collectionStagger}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate="visible"
            className="mt-[clamp(2rem,3.4vw,3.5rem)] grid grid-cols-1 gap-[clamp(1.25rem,2.6vw,2.75rem)] sm:grid-cols-2 xl:grid-cols-3"
          >
            {saved.map((watch) => (
              <CatalogueCard key={watch.slug} watch={watch} compact />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mt-[clamp(2rem,3.4vw,3.5rem)] flex flex-col items-center border border-border px-[clamp(1.5rem,5vw,4rem)] py-[clamp(3rem,6vw,5rem)] text-center"
            style={{
              background:
                'radial-gradient(70% 90% at 50% 0%, color-mix(in srgb, var(--glow) 12%, transparent), transparent 70%)',
            }}
          >
            <p
              aria-hidden="true"
              className="font-condensed text-[clamp(4rem,8vw,6.5rem)] leading-none text-border select-none"
            >
              ♡
            </p>
            <p className="mt-[clamp(1rem,2vw,1.5rem)] font-body text-[0.625rem] tracking-[0.28em] text-gold uppercase">
              Nothing saved yet
            </p>
            <h2 className="mt-4 max-w-[26ch] font-serif text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-medium tracking-[0.04em] text-ink">
              Mark a piece with the heart and it will wait here.
            </h2>
            <p className="mt-4 max-w-[46ch] font-body text-[0.9375rem] leading-relaxed text-ink-muted">
              Browsing is unhurried. Save the references you want to compare, then return when the
              shortlist feels right.
            </p>
            <Link
              to="/collection"
              className="group relative mt-[clamp(2rem,3vw,2.5rem)] inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden border border-gold/60 px-7 font-body text-[0.6875rem] tracking-[0.22em] text-gold uppercase transition-[color,font-weight] duration-300 group-hover:font-bold hover:text-ink-on-gold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
              />
              <span className="relative">Explore the collection</span>
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  )
}
