import { motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { collectionStagger, viewportOnce } from '../../lib/motion'
import { watches, type Watch } from '../../data/watches'
import { WatchCard } from '../ui/WatchCard'

const STORAGE_KEY = 'aurum:recently-viewed'
const MAX_REMEMBERED = 6
const MAX_SHOWN = 4

function readSlugs(): string[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const parsed = stored ? (JSON.parse(stored) as unknown) : []
    return Array.isArray(parsed) ? parsed.filter((slug): slug is string => typeof slug === 'string') : []
  } catch {
    return []
  }
}

/** Previous pieces in this browser, most recent first, excluding the current. */
function resolvePrevious(currentSlug: string): Watch[] {
  return readSlugs()
    .filter((slug) => slug !== currentSlug)
    .map((slug) => watches.find((watch) => watch.slug === slug))
    .filter((watch): watch is Watch => Boolean(watch))
    .slice(0, MAX_SHOWN)
}

/**
 * Pieces seen earlier in this browser. The current piece is recorded on mount
 * and excluded from the row, so the visitor always sees where they have been
 * rather than the page they are on.
 */
export function RecentlyViewed({ current }: { current: Watch }) {
  const [pieces] = useState(() => resolvePrevious(current.slug))
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const previous = readSlugs().filter((slug) => slug !== current.slug)

    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([current.slug, ...previous].slice(0, MAX_REMEMBERED)),
      )
    } catch {
      /* Private mode: the row still works for this visit. */
    }
  }, [current.slug])

  if (pieces.length === 0) return null

  return (
    <section
      aria-labelledby="recent-heading"
      className="overflow-x-clip border-t border-border bg-background pt-[clamp(3rem,5vw,5rem)] pb-[clamp(3.5rem,6vw,6rem)]"
    >
      <div className="container-site">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2
            id="recent-heading"
            className="font-serif text-[clamp(1.75rem,2.6vw,2.75rem)] leading-none font-medium tracking-[0.05em] text-ink"
          >
            Recently viewed
          </h2>
          <p className="font-body text-[0.6875rem] tracking-[0.24em] text-ink-muted uppercase">
            Kept on this device
          </p>
        </div>

        <motion.div
          variants={collectionStagger}
          initial={reduceMotion ? 'visible' : 'hidden'}
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-[clamp(2rem,3.2vw,3rem)] grid gap-[clamp(1.25rem,2.2vw,2rem)] sm:grid-cols-2 xl:grid-cols-4"
        >
          {pieces.map((piece, index) => (
            <WatchCard
              key={piece.slug}
              watch={piece}
              number={String(index + 1).padStart(2, '0')}
              variant="grid"
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
