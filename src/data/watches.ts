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

export type WatchChapter = {
  title: string
  body: string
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
  /** Tight crop of the dial, used by the product-page gallery. */
  detailImage: string
  /** One-line description used under the name on product pages. */
  tagline: string
  description: string
  highlights: string[]
  chapters: WatchChapter[]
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
    detailImage: '/images/collection/perpetuel-detail.webp',
    tagline: 'A calendar that remembers the centuries.',
    description:
      'A perpetual calendar that keeps the leap years until 2100 without correction. Day, date and month sit on a black dial beneath a white gold case, hand-finished in the Vallée de Joux.',
    highlights: [
      'Perpetual calendar, correct through 2100',
      'Hand-finished Calibre AU-04',
      '72-hour power reserve',
    ],
    chapters: [
      {
        title: 'The dial',
        body: 'Day, date and month on three silver counters, set into a black sunburst dial. The moonphase aperture is cut by hand and framed in white gold, so the calendar reads as one quiet composition.',
      },
      {
        title: 'The movement',
        body: 'Calibre AU-04 is assembled from 312 parts, with a solid gold rotor and bridges bevelled and decorated in the Vallée de Joux. It needs no correction until 2100.',
      },
      {
        title: 'The case',
        body: 'A 40 mm case in 18k white gold, polished and brushed by hand over eleven hours. Water resistant to 50 metres.',
      },
    ],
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
    detailImage: '/images/collection/tourbillon-detail.webp',
    tagline: 'One revolution a minute, for a lifetime.',
    description:
      'A flying tourbillon suspended beneath a smoked sapphire dial. The cage turns once a minute, its balance regulated to chronometer standards.',
    highlights: [
      'Flying tourbillon, 60-second rotation',
      'Chronometer-certified Calibre AU-03',
      '100-hour power reserve',
    ],
    chapters: [
      {
        title: 'The dial',
        body: 'An openworked black dial leaves the tourbillon cage visible at six o’clock. White gold hands and indices catch the light without competing with the mechanism.',
      },
      {
        title: 'The movement',
        body: 'The hand-wound AU-03 suspends its cage from a single bridge, removing the upper carriage and letting more light into the escapement. Each cage is assembled and regulated by one watchmaker.',
      },
      {
        title: 'The case',
        body: '41 mm of 18k white gold, with a sapphire caseback that frames the movement. Water resistant to 30 metres.',
      },
    ],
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
    detailImage: '/images/collection/chronographe-detail.webp',
    tagline: 'Measured in fifths of a second.',
    description:
      'A column-wheel chronograph in platinum, with two counters on a black dial and a case polished by hand. The pushers fall exactly where the fingers expect them.',
    highlights: [
      'Column-wheel chronograph',
      '950 platinum case',
      '60-hour power reserve',
    ],
    chapters: [
      {
        title: 'The dial',
        body: 'Two recessed counters and a tachymeter scale on a black dial. The pushers are shaped to fall exactly where the fingers expect them, with a crisp, mechanical return.',
      },
      {
        title: 'The movement',
        body: 'Calibre AU-02 is a column-wheel chronograph with a vertical clutch, so the seconds hand starts without a jump and the chronograph can run continuously without wear.',
      },
      {
        title: 'The case',
        body: '39 mm in 950 platinum, hand-polished and finished with a fine brushed flank. Water resistant to 50 metres.',
      },
    ],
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
    detailImage: '/images/collection/regulateur-detail.webp',
    tagline: 'The minutes take the centre.',
    description:
      'A classical regulator, its minutes at the centre and the hours on their own track. Rose gold, a cream dial and a hand-wound movement finished by hand.',
    highlights: [
      'Regulator display',
      'Hand-wound Calibre AU-01',
      '65-hour power reserve',
    ],
    chapters: [
      {
        title: 'The dial',
        body: 'Minutes at the centre, hours on their own track at twelve. A cream dial with rose gold indices and a railway minute scale, printed one colour at a time.',
      },
      {
        title: 'The movement',
        body: 'Calibre AU-01 is hand-wound and hand-finished, with Geneva stripes and blued screws visible through the caseback. Wound daily, it settles into a quiet rhythm.',
      },
      {
        title: 'The case',
        body: '38 mm in 18k rose gold, with a slim bezel and a warm, low profile on the wrist. Water resistant to 30 metres.',
      },
    ],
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
