import { motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { CatalogueCard } from '../components/ui/CatalogueCard'
import { materialGroups, watches } from '../data/watches'
import { eyebrowText, fadeUp, lineGrow, staggerContainer } from '../lib/motion'

/** Four pieces, one per material family, so every tab has something to show. */
const featured = watches.filter((watch) =>
  [
    'rose-gold-black-dial-minimalist',
    'diamond-gold-roman-date',
    'black-ceramic-diver',
    'black-gold-anti-magnetic',
  ].includes(watch.slug),
)

const groups = ['All', ...materialGroups]

/**
 * "2026 Collection" — four featured pieces as an editorial grid. The tabs
 * filter by material family; the last cell is a link through to the full
 * catalogue.
 *
 * The grid reflows as pieces are filtered, and the closing tile widens to
 * finish the row so the section never ends on a ragged edge.
 */
export function Collection2026() {
  const [group, setGroup] = useState('All')
  const reduceMotion = useReducedMotion()

  const pieces = useMemo(
    () => (group === 'All' ? featured : featured.filter((watch) => watch.materialGroup === group)),
    [group],
  )

  /* 4 pieces → tile spans 2; 2 pieces → 1; 1 piece → 2. */
  const tileSpan = pieces.length % 3 === 1 ? 'xl:col-span-2' : 'xl:col-span-1'

  return (
    <section
      id="editions"
      aria-labelledby="editions-heading"
      className="relative overflow-hidden bg-background pt-[clamp(4.5rem,9vw,9.75rem)] pb-[clamp(4rem,7vw,7.5rem)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(55% 45% at 0% 100%, color-mix(in srgb, var(--glow) 14%, transparent), transparent 72%)',
        }}
      />

      <div className="container-site relative">
        <h2 id="editions-heading" className="sr-only">
          2026 Collection
        </h2>

        <div className="flex flex-col gap-8 border-b border-border sm:flex-row sm:items-end sm:justify-between">
          <motion.p
            variants={staggerContainer}
            initial={reduceMotion ? 'visible' : 'hidden'}
            whileInView="visible"
            viewport={{ once: true, amount: 0.6 }}
            className="flex items-center gap-4 pb-5 font-body text-[clamp(0.6875rem,0.76vw,0.8125rem)] tracking-[0.28em] text-gold uppercase sm:pb-6"
          >
            <motion.span
              aria-hidden="true"
              variants={lineGrow}
              className="block h-px w-10 origin-left bg-gold"
            />
            <motion.span variants={eyebrowText}>2026 Collection</motion.span>
          </motion.p>

          <div
            role="tablist"
            aria-label="Filter the collection by material"
            onKeyDown={(event) => {
              if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
              event.preventDefault()

              const index = groups.indexOf(group)
              let next = index
              if (event.key === 'ArrowRight') next = (index + 1) % groups.length
              if (event.key === 'ArrowLeft') next = (index - 1 + groups.length) % groups.length
              if (event.key === 'Home') next = 0
              if (event.key === 'End') next = groups.length - 1

              setGroup(groups[next])
              document
                .getElementById(`material-${groups[next].toLowerCase().replace(/\s+/g, '-')}`)
                ?.focus()
            }}
            className="-mb-px flex max-w-full gap-0 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {groups.map((option) => {
              const active = option === group
              const optionId = `material-${option.toLowerCase().replace(/\s+/g, '-')}`
              return (
                <button
                  key={option}
                  id={optionId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls="editions-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => setGroup(option)}
                  className={`flex min-h-11 shrink-0 items-center border px-[clamp(0.375rem,1.9vw,2rem)] py-[clamp(0.75rem,1.4vw,1.25rem)] font-body text-[clamp(0.625rem,0.76vw,0.8125rem)] tracking-[clamp(0.08em,0.2vw,0.2em)] whitespace-nowrap uppercase transition-colors duration-300 ${
                    active
                      ? 'border-gold/55 bg-glow-darker/40 text-ink'
                      : 'border-transparent text-ink-muted hover:text-ink'
                  }`}
                >
                  {option}
                </button>
              )
            })}
          </div>
        </div>

        <motion.div
          key={group}
          id="editions-panel"
          role="tabpanel"
          aria-labelledby={`material-${group.toLowerCase().replace(/\s+/g, '-')}`}
          variants={staggerContainer}
          initial={reduceMotion ? 'visible' : 'hidden'}
          animate="visible"
          className="mt-[clamp(2.5rem,7vw,7.5rem)] grid grid-cols-1 gap-[clamp(1.5rem,3.3vw,3.5rem)] sm:grid-cols-2 xl:grid-cols-3"
        >
          {pieces.map((watch) => (
            <CatalogueCard key={watch.slug} watch={watch} />
          ))}

          <motion.div variants={fadeUp} className={`sm:col-span-2 ${tileSpan}`}>
            <Link
              to="/collection"
              className="group relative flex h-full min-h-[clamp(16rem,26vw,22rem)] flex-col justify-center overflow-hidden border border-border p-[clamp(2rem,4vw,3.5rem)] transition-colors duration-500 hover:border-gold/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              style={{
                background:
                  'linear-gradient(140deg, color-mix(in srgb, var(--glow) 30%, var(--background)) 0%, var(--background-alt) 68%)',
              }}
            >
              <img
                src="/icons/watch-glyph.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 bottom-[-18%] w-[62%] max-w-[22rem] opacity-[0.07] transition-opacity duration-500 group-hover:opacity-[0.12]"
              />

              <p className="relative font-body text-[0.6875rem] tracking-[0.28em] text-gold uppercase">
                The full collection
              </p>
              <p className="relative mt-4 flex items-center gap-5 font-serif text-[clamp(1.75rem,2.4vw,2.5rem)] leading-none text-ink">
                Discover more
                <svg
                  aria-hidden="true"
                  viewBox="0 0 32 16"
                  fill="none"
                  className="h-4 w-8 transition-transform duration-500 ease-out group-hover:translate-x-2"
                >
                  <path d="M0 8h29M22 1l7 7-7 7" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </p>
              <p className="relative mt-5 max-w-[34ch] font-body text-[clamp(0.875rem,0.95vw,0.9375rem)] leading-relaxed text-ink-muted">
                The full catalogue — both houses, every material, and what is currently on offer.
              </p>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
