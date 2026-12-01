import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router'
import {
  brands,
  discountPercent,
  isOnOffer,
  materialGroups,
  watches,
  type Watch,
} from '../data/watches'

/** Sentinel used by every single-choice filter. */
export const ALL = 'All'

/** Price buckets — half-open ranges, so no piece can land in two of them. */
export const priceBands = [
  { id: 'under-10k', label: 'Under CHF 10,000', short: 'Under 10k', min: 0, max: 10_000 },
  { id: '10k-20k', label: 'CHF 10,000 – 20,000', short: '10k – 20k', min: 10_000, max: 20_000 },
  { id: '20k-40k', label: 'CHF 20,000 – 40,000', short: '20k – 40k', min: 20_000, max: 40_000 },
  {
    id: 'over-40k',
    label: 'CHF 40,000 and above',
    short: '40k +',
    min: 40_000,
    max: Number.POSITIVE_INFINITY,
  },
] as const

export type PriceBandId = (typeof priceBands)[number]['id']

export const sorts = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Lowest price' },
  { id: 'price-desc', label: 'Highest price' },
  { id: 'discount', label: 'Biggest saving' },
] as const

export type SortId = (typeof sorts)[number]['id']

export type CollectionFilters = {
  brand: string
  /** A material family from `materialGroups`, or `ALL`. */
  material: string
  price: PriceBandId | 'any'
  offer: boolean
  sort: SortId
}

export const defaultFilters: CollectionFilters = {
  brand: ALL,
  material: ALL,
  price: 'any',
  offer: false,
  sort: 'featured',
}

/** Reads a URL query string into filters, ignoring anything unknown. */
export function readFilters(params: URLSearchParams): CollectionFilters {
  const brand = params.get('brand') ?? ''
  const material = params.get('material') ?? ''
  const price = params.get('price') ?? ''
  const sort = params.get('sort') ?? ''

  return {
    brand: brands.includes(brand) ? brand : ALL,
    material: (materialGroups as readonly string[]).includes(material) ? material : ALL,
    price: priceBands.some((band) => band.id === price) ? (price as PriceBandId) : 'any',
    offer: params.get('offer') === '1',
    sort: sorts.some((option) => option.id === sort) ? (sort as SortId) : 'featured',
  }
}

/** Writes filters back to a query string, leaving defaults out of the URL. */
export function writeFilters(filters: CollectionFilters): URLSearchParams {
  const params = new URLSearchParams()

  if (filters.brand !== ALL) params.set('brand', filters.brand)
  if (filters.material !== ALL) params.set('material', filters.material)
  if (filters.price !== 'any') params.set('price', filters.price)
  if (filters.offer) params.set('offer', '1')
  if (filters.sort !== 'featured') params.set('sort', filters.sort)

  return params
}

/** How many filters are narrowing the catalogue (sort is not one). */
export function countActiveFilters(filters: CollectionFilters): number {
  return (
    (filters.brand !== ALL ? 1 : 0) +
    (filters.material !== ALL ? 1 : 0) +
    (filters.price !== 'any' ? 1 : 0) +
    (filters.offer ? 1 : 0)
  )
}

/** Applies every filter, then sorts the survivors. */
export function selectWatches(filters: CollectionFilters, now = Date.now()): Watch[] {
  const band = priceBands.find((option) => option.id === filters.price)

  const result = watches.filter((watch) => {
    if (filters.brand !== ALL && watch.brand !== filters.brand) return false
    if (filters.material !== ALL && watch.materialGroup !== filters.material) return false
    if (band && (watch.price < band.min || watch.price >= band.max)) return false
    if (filters.offer && !isOnOffer(watch, now)) return false
    return true
  })

  switch (filters.sort) {
    case 'price-asc':
      return [...result].sort((a, b) => a.price - b.price)
    case 'price-desc':
      return [...result].sort((a, b) => b.price - a.price)
    case 'discount':
      return [...result].sort(
        (a, b) => discountPercent(b) - discountPercent(a) || a.price - b.price,
      )
    default:
      /* Featured keeps the curated catalogue order. */
      return result
  }
}

/**
 * Filters live in the URL, so every view is shareable. Refinements replace the
 * current entry rather than filling the back stack with every click.
 */
export function useCollectionFilters() {
  const [params, setParams] = useSearchParams()

  const filters = useMemo(() => readFilters(params), [params])
  const results = useMemo(() => selectWatches(filters), [filters])
  const activeCount = countActiveFilters(filters)

  const update = useCallback(
    (patch: Partial<CollectionFilters>) => {
      setParams(writeFilters({ ...filters, ...patch }), { replace: true })
    },
    [filters, setParams],
  )

  const reset = useCallback(() => {
    setParams(new URLSearchParams(), { replace: true })
  }, [setParams])

  return { filters, results, update, reset, activeCount }
}
