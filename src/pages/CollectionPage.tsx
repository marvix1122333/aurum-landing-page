import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useState } from 'react'
import { FilterControls } from '../components/collection/FilterControls'
import { FilterSheet } from '../components/collection/FilterSheet'
import { CatalogueCard } from '../components/ui/CatalogueCard'
import { watches } from '../data/watches'
import { useCollectionFilters, sorts } from '../lib/collectionFilters'
import {
  collectionStagger,
  easeOut,
  eyebrowText,
  fadeUpSoft,
  lineGrow,
} from '../lib/motion'

const totalPieces = watches.length

/**
 * The catalogue: a spacious hero, a sticky filter bar that writes to the URL,
 * and a grid that reflows with layout animation as filters change. Below
 * 1024px the bar collapses to a Filters button and a bottom sheet.
 */
export function CollectionPage() {
  const { filters, results, update, reset, activeCount } = useCollectionFilters()
  const [sheetOpen, setSheetOpen] = useState(false)
  const reduceMotion = useReducedMotion()

  const count = results.length
  const sortLabel = sorts.find((option) => option.id === filters.sort)?.label ?? 'Featured'
  const closeSheet = useCallback(() => setSheetOpen(false), [])

  const cardMotion = reduceMotion
    ? { initial: false as const, transition: { duration: 0 } }
    : {
        initial: { opacity: 0, y: 24, scale: 0.985 },
        transition: { duration: 0.45, ease: easeOut },
      }

  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                               */}
      {/* ------------------------------------------------------------------ */}
      <section
        aria-labelledby="collection-heading"
        className="relative overflow-hidden bg-background pt-[clamp(3rem,5.5vw,6rem)] pb-[clamp(2.5rem,4vw,4.5rem)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(60% 80% at 82% 0%, color-mix(in srgb, var(--glow) 22%, transparent), transparent 70%)',
          }}
        />

        <div className="container-site relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[clamp(1rem,2vw,2rem)] right-[clamp(1.5rem,6.94vw,7.5rem)] hidden select-none lg:block"
          >
            <span
              className="block font-condensed text-[clamp(9rem,15vw,14rem)] leading-[0.8] text-transparent"
              style={{ WebkitTextStroke: '1px var(--border)' }}
            >
              {String(totalPieces).padStart(2, '0')}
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
              The complete collection
            </motion.p>
            <motion.span
              variants={eyebrowText}
              className="ml-[clamp(0.75rem,1.16vw,1.25rem)] hidden font-body text-[clamp(0.75rem,0.81vw,0.875rem)] text-ink-muted sm:inline"
            >
              {totalPieces} references
            </motion.span>
          </motion.div>

          <motion.h1
            id="collection-heading"
            variants={fadeUpSoft}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate="visible"
            className="mt-[clamp(1.5rem,2.6vw,2.75rem)] max-w-[18ch] font-heading text-[clamp(2rem,5.4vw,5.5rem)] leading-[0.98] font-normal tracking-[0.03em] text-ink"
          >
            Every piece,
            <span className="block text-transparent [-webkit-text-stroke:0.014em_var(--gold)]">
              one hand.
            </span>
          </motion.h1>

          <motion.div
            variants={fadeUpSoft}
            initial={reduceMotion ? 'visible' : 'hidden'}
            animate="visible"
            className="mt-[clamp(1.5rem,2.4vw,2.5rem)] flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          >
            <p className="max-w-[52ch] font-body text-[clamp(0.9375rem,1.05vw,1.0625rem)] leading-[1.85] text-ink-muted">
              Two houses, one standard. Every reference is assembled, regulated and cased by a
              single watchmaker in the Vallée de Joux — from a ceramic diver to a diamond-set
              date. Filter by house, material or price, or begin with what is currently reduced.
            </p>

            <p className="shrink-0 font-serif text-[clamp(0.9375rem,1.15vw,1.125rem)] tracking-[0.06em] text-ink-muted italic">
              Geneva · Le Brassus · Vallée de Joux
            </p>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Sticky filter bar                                                  */}
      {/* ------------------------------------------------------------------ */}
      <div className="sticky top-[var(--header-height)] z-30 border-y border-border bg-background/95 backdrop-blur-xl">
        <div className="container-site">
          <div className="hidden items-end gap-6 py-3 lg:flex">
            <div className="flex shrink-0 flex-col gap-2 border-r border-border pr-6">
              <span className="font-body text-[0.5rem] tracking-[0.3em] text-ink-muted uppercase">
                Refine
              </span>
              <span className="flex h-11 items-center gap-2 font-serif text-lg leading-none text-ink">
                <span className="text-gold oldstyle-nums">{String(count).padStart(2, '0')}</span>
                <span className="font-body text-[0.5625rem] tracking-[0.18em] text-ink-muted uppercase">
                  {count === 1 ? 'piece' : 'pieces'}
                </span>
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <FilterControls variant="bar" filters={filters} update={update} />
            </div>
          </div>

          <div className="flex items-center gap-3 py-3 lg:hidden">
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="group flex min-h-12 shrink-0 items-center gap-2.5 border border-gold/45 bg-gold/10 px-4 font-body text-[0.625rem] tracking-[0.2em] text-gold uppercase transition-[color,background-color,border-color,font-weight] duration-300 hover:border-gold/70 hover:bg-gold/15 hover:font-bold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
            >
              <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                <path
                  d="M3 5h14M6 10h8M9 15h2"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
              </svg>
              Refine
              <span
                className={`flex h-5 min-w-5 items-center justify-center px-1 font-body text-[0.5625rem] font-bold tracking-normal ${
                  activeCount > 0
                    ? 'bg-gold text-ink-on-gold'
                    : 'border border-gold/40 text-gold'
                }`}
              >
                {activeCount > 0 ? activeCount : '0'}
              </span>
            </button>

            <span className="relative ml-auto min-w-0 max-w-[11rem] flex-1">
              <select
                aria-label="Sort pieces"
                value={filters.sort}
                onChange={(event) =>
                  update({ sort: event.target.value as (typeof sorts)[number]['id'] })
                }
                className="h-12 w-full appearance-none border border-border bg-background-alt pr-8 pl-3 font-body text-[0.625rem] tracking-[0.08em] text-ink uppercase transition-colors duration-300 [color-scheme:dark] hover:border-gold/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {sorts.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="pointer-events-none absolute top-1/2 right-3 h-3 w-3 -translate-y-1/2 text-gold"
              >
                <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </span>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------------ */}
      {/* Results                                                            */}
      {/* ------------------------------------------------------------------ */}
      <section aria-label="Pieces" className="bg-background pb-[clamp(4rem,7vw,8rem)]">
        <div className="container-site">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-b border-border py-[clamp(1.5rem,2.4vw,2.25rem)]">
            <p
              role="status"
              aria-live="polite"
              className="flex items-baseline gap-2 font-serif text-[clamp(1.125rem,1.5vw,1.5rem)] leading-none tracking-[0.04em]"
            >
              <span className="text-[1.6em] leading-none text-gold oldstyle-nums">
                {String(count).padStart(2, '0')}
              </span>
              <span className="text-ink">{count === 1 ? 'piece' : 'pieces'}</span>
              {activeCount > 0 && (
                <span className="font-body text-[0.625rem] tracking-[0.2em] text-ink-muted uppercase">
                  of {totalPieces}
                </span>
              )}
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <p className="hidden font-body text-[0.625rem] tracking-[0.2em] text-ink-muted uppercase sm:block">
                Sorted by {sortLabel}
              </p>
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={reset}
                  className="flex min-h-11 items-center gap-2 font-body text-[0.625rem] tracking-[0.2em] text-gold uppercase transition-[color,font-weight] duration-300 hover:font-bold hover:text-gold-light focus-visible:font-bold motion-reduce:transition-none"
                >
                  Clear all filters
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-3 w-3">
                    <path d="m5 5 14 14M19 5 5 19" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {count > 0 ? (
            <motion.div
              layout={!reduceMotion}
              className="mt-[clamp(2rem,3.4vw,3.5rem)] grid grid-cols-1 gap-[clamp(1.25rem,2.6vw,2.75rem)] sm:grid-cols-2 xl:grid-cols-3"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((watch) => (
                  <motion.div
                    key={watch.slug}
                    layout={!reduceMotion}
                    initial={cardMotion.initial}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                    transition={cardMotion.transition}
                    className="h-full"
                  >
                    <CatalogueCard watch={watch} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <EmptyState onReset={reset} reduceMotion={Boolean(reduceMotion)} />
          )}
        </div>
      </section>

      <FilterSheet
        open={sheetOpen}
        onClose={closeSheet}
        filters={filters}
        update={update}
        reset={reset}
        activeCount={activeCount}
        resultCount={count}
      />
    </>
  )
}

/**
 * Shown when the filters exclude everything. It names the situation, offers a
 * way out and keeps the house's ghost-numeral motif.
 */
function EmptyState({ onReset, reduceMotion }: { onReset: () => void; reduceMotion: boolean }) {
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: easeOut }}
      className="mt-[clamp(2rem,3.4vw,3.5rem)] flex flex-col items-center border border-border px-[clamp(1.5rem,5vw,4rem)] py-[clamp(3rem,6vw,5.5rem)] text-center"
      style={{
        background:
          'radial-gradient(70% 90% at 50% 0%, color-mix(in srgb, var(--glow) 12%, transparent), transparent 70%)',
      }}
    >
      <p
        aria-hidden="true"
        className="font-condensed text-[clamp(4rem,9vw,7rem)] leading-none text-border select-none"
      >
        00
      </p>

      <p className="mt-[clamp(1rem,2vw,1.75rem)] font-body text-[0.625rem] tracking-[0.28em] text-gold uppercase">
        Nothing in this view
      </p>

      <h2 className="mt-4 max-w-[24ch] font-serif text-[clamp(1.5rem,2.6vw,2.25rem)] leading-tight font-medium tracking-[0.04em] text-ink">
        No piece matches every filter.
      </h2>

      <p className="mt-4 max-w-[44ch] font-body text-[0.9375rem] leading-relaxed text-ink-muted">
        Loosen one of the filters — a different house, a wider price, or both materials — and the
        catalogue opens again.
      </p>

      <button
        type="button"
        onClick={onReset}
        className="group relative mt-[clamp(2rem,3vw,2.5rem)] inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden border border-gold/60 px-7 font-body text-[0.6875rem] tracking-[0.22em] text-gold uppercase transition-[color,font-weight] duration-300 group-hover:font-bold hover:text-ink-on-gold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none"
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
        />
        <span className="relative">Clear all filters</span>
      </button>
    </motion.div>
  )
}
