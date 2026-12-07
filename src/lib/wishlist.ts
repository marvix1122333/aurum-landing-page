import { useCallback, useSyncExternalStore } from 'react'

/**
 * The wishlist is a list of slugs in localStorage — enough for a visitor to
 * gather pieces while browsing and find them again at /wishlist.
 *
 * State lives outside React so the save button, the header count and the
 * wishlist page all stay in step, including across tabs via the storage event.
 */
export const WISHLIST_KEY = 'aurum:wishlist'

const EMPTY: string[] = []
const listeners = new Set<() => void>()
let snapshot: string[] | null = null

function read(): string[] {
  if (typeof window === 'undefined') return EMPTY

  try {
    const stored = window.localStorage.getItem(WISHLIST_KEY)
    if (!stored) return EMPTY
    const parsed = JSON.parse(stored) as unknown
    return Array.isArray(parsed)
      ? parsed.filter((slug): slug is string => typeof slug === 'string')
      : EMPTY
  } catch {
    return EMPTY
  }
}

/** Stable snapshot — a new array is only published when the list really changes. */
export function getWishlist(): string[] {
  if (snapshot === null) snapshot = read()
  return snapshot
}

function notify() {
  snapshot = null
  for (const listener of listeners) listener()
}

export function subscribeWishlist(listener: () => void) {
  listeners.add(listener)

  const onStorage = (event: StorageEvent) => {
    if (event.key !== WISHLIST_KEY) return
    snapshot = null
    listener()
  }

  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', onStorage)
  }
}

function persist(slugs: string[]) {
  try {
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(slugs))
  } catch {
    /* Private mode: this visit still reflects the choice in memory. */
  }

  snapshot = slugs
  notify()
}

/** Adds or removes a piece. Returns true when the piece is now saved. */
export function toggleWishlist(slug: string): boolean {
  const next = new Set(getWishlist())
  const saved = !next.has(slug)

  if (saved) next.add(slug)
  else next.delete(slug)

  persist([...next])
  return saved
}

export function removeFromWishlist(slug: string) {
  const next = getWishlist().filter((item) => item !== slug)
  persist(next)
}

export function clearWishlist() {
  persist([])
}

export function useWishlist() {
  const slugs = useSyncExternalStore(subscribeWishlist, getWishlist, () => EMPTY)

  const has = useCallback((slug: string) => slugs.includes(slug), [slugs])
  const toggle = useCallback((slug: string) => toggleWishlist(slug), [])
  const remove = useCallback((slug: string) => removeFromWishlist(slug), [])
  const clear = useCallback(() => clearWishlist(), [])

  return { slugs, count: slugs.length, has, toggle, remove, clear }
}
