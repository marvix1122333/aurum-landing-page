/**
 * The AURUM catalogue — the single source of truth for every piece.
 *
 * Prices are plain numbers so pages can sort and format them; `formatPrice`
 * renders them the way the brand writes them (`CHF 8,400`).
 */

export type WatchSpecs = {
  case: string
  movement: string
  waterResistance: string
  powerReserve: string
}

export type Watch = {
  slug: string
  brand: string
  name: string
  /** Reference without the "REF." prefix, e.g. "AU-001". */
  ref: string
  finish: string
  price: number
  image: string
  description: string
  specs: WatchSpecs
}

/** Catalogue order is highest price first. */
export const watches: Watch[] = [
  {
    slug: 'perpetuel',
    brand: 'AURUM',
    name: 'Perpetuel',
    ref: 'AU-004',
    finish: 'White Gold',
    price: 48_000,
    image: '/images/collection/perpetuel.webp',
    description:
      'A perpetual calendar that keeps the leap years until 2100 without correction. Day, date and month sit on a black dial beneath a white gold case, hand-finished in the Vallée de Joux.',
    specs: {
      case: '40 mm · 18k white gold',
      movement: 'AURUM Calibre AU-04 · automatic perpetual calendar',
      waterResistance: '50 m',
      powerReserve: '72 hours',
    },
  },
  {
    slug: 'tourbillon',
    brand: 'AURUM',
    name: 'Tourbillon',
    ref: 'AU-003',
    finish: 'White Gold',
    price: 32_000,
    image: '/images/collection/tourbillon.webp',
    description:
      'A flying tourbillon suspended beneath a smoked sapphire dial. The cage turns once a minute, its balance regulated to chronometer standards.',
    specs: {
      case: '41 mm · 18k white gold',
      movement: 'AURUM Calibre AU-03 · hand-wound flying tourbillon',
      waterResistance: '30 m',
      powerReserve: '100 hours',
    },
  },
  {
    slug: 'chronographe',
    brand: 'AURUM',
    name: 'Chronographe',
    ref: 'AU-002',
    finish: 'Platinum',
    price: 14_200,
    image: '/images/collection/chronographe.webp',
    description:
      'A column-wheel chronograph in platinum, with two counters on a black dial and a case polished by hand. The pushers fall exactly where the fingers expect them.',
    specs: {
      case: '39 mm · 950 platinum',
      movement: 'AURUM Calibre AU-02 · automatic column-wheel chronograph',
      waterResistance: '50 m',
      powerReserve: '60 hours',
    },
  },
  {
    slug: 'regulateur',
    brand: 'AURUM',
    name: 'Regulateur',
    ref: 'AU-001',
    finish: 'Rose Gold',
    price: 8_400,
    image: '/images/collection/regulateur.webp',
    description:
      'A classical regulator, its minutes at the centre and the hours on their own track. Rose gold, a cream dial and a hand-wound movement finished by hand.',
    specs: {
      case: '38 mm · 18k rose gold',
      movement: 'AURUM Calibre AU-01 · hand-wound regulator',
      waterResistance: '30 m',
      powerReserve: '65 hours',
    },
  },
]

/** Highest price first, for any page that lists the catalogue. */
export const watchesByPrice: Watch[] = [...watches].sort((a, b) => b.price - a.price)

export function getWatch(slug: string | undefined): Watch | undefined {
  return watches.find((watch) => watch.slug === slug)
}

const priceFormat = new Intl.NumberFormat('en-US')

export function formatPrice(price: number): string {
  return `CHF ${priceFormat.format(price)}`
}
