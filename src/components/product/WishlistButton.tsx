import { useState } from 'react'
import type { Watch } from '../../data/watches'

const STORAGE_KEY = 'aurum:wishlist'

function readWishlist(): string[] {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    return stored ? (JSON.parse(stored) as string[]) : []
  } catch {
    return []
  }
}

/** Saves a piece to the browser's wishlist; the choice survives reloads. */
export function WishlistButton({ watch }: { watch: Watch }) {
  const [saved, setSaved] = useState(() => readWishlist().includes(watch.slug))

  function toggle() {
    const next = new Set(readWishlist())
    if (next.has(watch.slug)) next.delete(watch.slug)
    else next.add(watch.slug)

    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]))
    } catch {
      /* Private mode: the button still reflects the choice for this visit. */
    }

    setSaved(next.has(watch.slug))
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      className={`flex h-[3.5rem] items-center justify-center gap-3 border px-5 font-body text-[0.625rem] tracking-[0.2em] uppercase transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
        saved
          ? 'border-gold/60 text-gold'
          : 'border-border text-ink-muted hover:border-gold/50 hover:text-ink'
      }`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill={saved ? 'currentColor' : 'none'}
        className="h-4 w-4"
      >
        <path
          d="M12 20.5s-7.5-4.6-7.5-9.6A4.1 4.1 0 0 1 12 7.9a4.1 4.1 0 0 1 7.5 3c0 5-7.5 9.6-7.5 9.6Z"
          stroke="currentColor"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
      </svg>
      {saved ? 'Saved' : 'Save'}
    </button>
  )
}
