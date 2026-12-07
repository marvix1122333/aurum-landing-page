import type { Watch } from '../../data/watches'
import { useWishlist } from '../../lib/wishlist'

/**
 * Saves a piece to the browser's wishlist; the choice survives reloads and is
 * collected at /wishlist, which the header links to.
 */
export function WishlistButton({ watch }: { watch: Watch }) {
  const { has, toggle } = useWishlist()
  const saved = has(watch.slug)

  return (
    <button
      type="button"
      onClick={() => toggle(watch.slug)}
      aria-pressed={saved}
      className={`flex h-[3.5rem] items-center justify-center gap-3 border px-5 font-body text-[0.625rem] tracking-[0.2em] uppercase transition-[color,background-color,border-color,font-weight] duration-300 hover:font-bold focus-visible:font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-reduce:transition-none ${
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
