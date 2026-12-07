/**
 * The catalogue — the single source of truth for every piece.
 *
 * Names describe what is visible in the photograph (material, dial, feature,
 * type); brands live in their own field and references are internal codes.
 * Prices are plain numbers so pages can sort and format them.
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

/** The four gallery views every piece carries. */
export type ViewLabel = 'Full' | 'Dial' | 'Case' | 'Detail'

/** The three vector technical studies that stand in for macro photography. */
export type StudyKind = 'dial' | 'case' | 'detail'

export type WatchView = {
  label: ViewLabel
  /** Source photograph. The picture component swaps in its optimised variants. */
  src: string
  /** object-position inside the frame, as CSS percentages. */
  position: string
  /** Extra zoom on top of object-cover, used to derive crops from one photo. */
  scale: number
  alt: string
  /**
   * Macro views are drawn as vector plates instead of magnifying a 1200px
   * frame, so the Dial, Case and Detail views stay sharp at any zoom.
   */
  study?: StudyKind
}

export type Watch = {
  slug: string
  brand: string
  name: string
  /** Internal reference without the "REF." prefix, e.g. "AU-001". */
  ref: string
  /** Primary case/bracelet material, e.g. "18k Rose Gold". */
  material: string
  /** Visible dial colour, e.g. "Black", "Blue", "Gold". */
  dialColor: string
  /** Surface treatment, e.g. "Polished rose gold" or "Diamond-set, polished". */
  finish: string
  /** Material family, used by the filters and the home-page tabs. */
  materialGroup: MaterialGroup
  price: number
  /** Pre-sale price. Present only while the piece is on offer. */
  originalPrice?: number
  /** Last day of the offer, ISO date. */
  saleEndsAt?: string
  image: string
  /** Tight crop of the dial. Optional: views can be derived from `image`. */
  detailImage?: string
  /** One-line description used under the name on product pages. */
  tagline: string
  description: string
  highlights: string[]
  chapters: WatchChapter[]
  specs: WatchSpecs
  /** Full, Dial, Case and Detail — assembled once from the photographs. */
  views: WatchView[]
}

/** Material families, cheapest to most precious. */
export const materialGroups = [
  'Steel & ceramic',
  'Gold & steel',
  'Solid gold',
  'Diamond-set',
] as const

export type MaterialGroup = (typeof materialGroups)[number]

/**
 * Curated order — the "Featured" sort and the home page. It deliberately
 * alternates houses, materials and prices instead of running down the range.
 */
type WatchSeed = Omit<Watch, 'views'>

const catalogue: WatchSeed[] = [
  {
    slug: 'rose-gold-black-dial-minimalist',
    brand: 'AURUM',
    name: 'Rose Gold Black-Dial Minimalist',
    ref: 'AU-001',
    material: '18k Rose Gold',
    dialColor: 'Black',
    finish: 'Polished rose gold',
    materialGroup: 'Solid gold',
    price: 14_200,
    originalPrice: 16_800,
    saleEndsAt: '2027-02-14',
    image: '/images/collection/rose-gold-minimalist.webp',
    detailImage: '/images/collection/rose-gold-minimalist-detail.webp',
    tagline: 'Nothing but the hour.',
    description:
      'A slim rose gold case, a black dial and a black mesh bracelet. The three hands are the only interruption.',
    highlights: [
      '18k rose gold case',
      'Black dial with rose gold hands',
      'Black Milanese mesh bracelet',
    ],
    chapters: [
      {
        title: 'The dial',
        body: 'A matte black dial is divided by fine printed rays, with rose gold hands and no numerals. The effect is quiet: the time reads at a glance, then the dial disappears again.',
      },
      {
        title: 'The movement',
        body: 'A hand-wound calibre, finished with Geneva stripes and blued screws, visible through a sapphire caseback. The watch is built to be read from the front and admired from the back.',
      },
      {
        title: 'The case',
        body: 'A 40 mm case in 18k rose gold, polished by hand and paired with a Milanese mesh bracelet. Water resistant to 30 metres.',
      },
    ],
    specs: {
      case: '40 mm · 18k rose gold',
      movement: 'Hand-wound · Geneva-striped',
      waterResistance: '30 m',
      powerReserve: '60 hours',
    },
  },
  {
    slug: 'diamond-gold-roman-date',
    brand: 'Rolex',
    name: 'Diamond-Set Gold Roman Date',
    ref: 'RX-005',
    material: 'Diamond-Set Gold & Steel',
    dialColor: 'Gold',
    finish: 'Diamond-set, polished',
    materialGroup: 'Diamond-set',
    price: 48_000,
    image: '/images/shop/rolex/diamond-gold-roman-date.webp',
    detailImage: '/images/shop/rolex/diamond-gold-roman-date-detail.webp',
    tagline: 'A gold dial under a field of diamonds.',
    description:
      'A gold dial with Roman numerals, framed by a case and bracelet set with brilliant-cut diamonds. Two-tone links and a date aperture keep the composition warm rather than cold.',
    highlights: [
      'Full diamond-set case and bracelet',
      'Gold dial with Roman numerals',
      'Date aperture at three o’clock',
    ],
    chapters: [
      {
        title: 'The dial',
        body: 'A champagne-gold dial is set with black Roman numerals, with the date under a gold-framed aperture. The result balances brilliance with one genuinely practical detail.',
      },
      {
        title: 'The stones',
        body: 'Brilliant-cut diamonds are set by hand across the bezel, case and bracelet. Each stone is chosen for colour and clarity so the surface reads as one continuous light.',
      },
      {
        title: 'The case',
        body: 'A 36 mm gold and steel case, polished by hand and finished with a diamond-set crown. Water resistant to 100 metres.',
      },
    ],
    specs: {
      case: '36 mm · diamond-set gold & steel',
      movement: 'Automatic · date',
      waterResistance: '100 m',
      powerReserve: '55 hours',
    },
  },
  {
    slug: 'black-ceramic-diver',
    brand: 'Rolex',
    name: 'Black Ceramic Diver',
    ref: 'RX-001',
    material: 'Black Ceramic & Steel',
    dialColor: 'Black',
    finish: 'Matte black',
    materialGroup: 'Steel & ceramic',
    price: 6_900,
    originalPrice: 8_000,
    saleEndsAt: '2027-01-31',
    image: '/images/shop/rolex/black-ceramic-diver.webp',
    detailImage: '/images/shop/rolex/black-ceramic-diver-detail.webp',
    tagline: 'Built for depth, dressed in black.',
    description:
      'A black ceramic bezel and case over a matte black dial, with luminous markers and a date window. The bracelet continues the monochrome finish to the clasp.',
    highlights: ['Black ceramic bezel', 'Luminous hour markers', 'Date aperture at three o’clock'],
    chapters: [
      {
        title: 'The dial',
        body: 'A matte black dial carries round and baton markers filled with luminous material. The date sits under a black-framed aperture, keeping the face even.',
      },
      {
        title: 'The movement',
        body: 'A chronometer-rated automatic with a 70-hour reserve, protected by a soft-iron cage and a screw-down caseback. It is the most contemporary piece in the range.',
      },
      {
        title: 'The case',
        body: 'A 40 mm black ceramic and steel case with a unidirectional diving bezel. Water resistant to 300 metres.',
      },
    ],
    specs: {
      case: '40 mm · black ceramic & steel',
      movement: 'Automatic · chronometer',
      waterResistance: '300 m',
      powerReserve: '70 hours',
    },
  },
  {
    slug: 'rose-gold-speckled-subdial',
    brand: 'AURUM',
    name: 'Rose Gold Speckled-Dial Subdial',
    ref: 'AU-003',
    material: '18k Rose Gold',
    dialColor: 'Black',
    finish: 'Polished rose gold',
    materialGroup: 'Solid gold',
    price: 18_400,
    image: '/images/collection/rose-gold-speckled-subdial.webp',
    detailImage: '/images/collection/rose-gold-speckled-subdial-detail.webp',
    tagline: 'A quiet dial, a single beating counter.',
    description:
      'A rose gold case with a black speckled dial and a silver arc across the top. The subdial at nine keeps the composition calm.',
    highlights: [
      'Subdial at nine o’clock',
      'Speckled black dial with a silver arc',
      'Rose gold case and mesh bracelet',
    ],
    chapters: [
      {
        title: 'The dial',
        body: 'A black speckled dial is cut by a polished silver arc and a single subdial. Rose gold hands and markers pick up the warmth of the case.',
      },
      {
        title: 'The movement',
        body: 'A hand-wound calibre, regulated in five positions before it is cased. The subdial runs on its own wheel train, so the face reads as two quiet layers.',
      },
      {
        title: 'The case',
        body: 'A 40 mm case in 18k rose gold, with a slim bezel and a black mesh bracelet. Water resistant to 50 metres.',
      },
    ],
    specs: {
      case: '40 mm · 18k rose gold',
      movement: 'Hand-wound · subdial',
      waterResistance: '50 m',
      powerReserve: '65 hours',
    },
  },
  {
    slug: 'diamond-steel-blue-wave',
    brand: 'Rolex',
    name: 'Diamond-Set Steel Blue Wave',
    ref: 'RX-003',
    material: 'Diamond-Set Steel',
    dialColor: 'Blue',
    finish: 'Diamond-set, polished',
    materialGroup: 'Diamond-set',
    price: 32_000,
    originalPrice: 39_000,
    saleEndsAt: '2027-01-15',
    image: '/images/shop/rolex/diamond-steel-blue-wave.webp',
    detailImage: '/images/shop/rolex/diamond-steel-blue-wave-detail.webp',
    tagline: 'A wave dial held in diamonds.',
    description:
      'A blue wave dial and a diamond-set bezel, framed by a steel case with a gold crown. The bracelet carries the same wave texture around the wrist.',
    highlights: [
      'Diamond-set bezel',
      'Blue wave dial with a date aperture',
      'Gold crown against steel',
    ],
    chapters: [
      {
        title: 'The dial',
        body: 'A blue dial is worked into a wave pattern, with applied markers and a date at three o’clock. The date sits in a plain aperture, without a magnifier interrupting the blue field.',
      },
      {
        title: 'The stones',
        body: 'The bezel is set with baguette and brilliant-cut diamonds in a continuous ring. Steel and gold are left visible between the stones so the watch still reads as a sports watch.',
      },
      {
        title: 'The case',
        body: 'A 40 mm steel case with a diamond-set bezel and a gold crown. Water resistant to 100 metres.',
      },
    ],
    specs: {
      case: '40 mm · diamond-set steel',
      movement: 'Automatic · date',
      waterResistance: '100 m',
      powerReserve: '70 hours',
    },
  },
  {
    slug: 'black-gold-anti-magnetic',
    brand: 'Rolex',
    name: 'Black Gold Anti-Magnetic',
    ref: 'RX-002',
    material: 'Black PVD Steel & 18k Gold',
    dialColor: 'Black',
    finish: 'Polished black',
    materialGroup: 'Gold & steel',
    price: 7_900,
    image: '/images/shop/rolex/black-gold-anti-magnetic.webp',
    detailImage: '/images/shop/rolex/black-gold-anti-magnetic-detail.webp',
    tagline: 'A black case with a current of gold.',
    description:
      'A black-coated case and bracelet with yellow gold hands, markers and crown. The lightning-bolt seconds hand signals its anti-magnetic construction.',
    highlights: [
      'Anti-magnetic movement',
      'Black case with 18k gold details',
      'Lightning-bolt seconds hand',
    ],
    chapters: [
      {
        title: 'The dial',
        body: 'A black dial carries yellow gold baton markers and hands, with a lightning-bolt seconds hand. The gold is the only colour, so the watch reads as black from across the room.',
      },
      {
        title: 'The movement',
        body: 'The calibre is shielded against magnetic fields, with an anti-magnetic escapement. It is built for laboratories and workshops as much as for evenings.',
      },
      {
        title: 'The case',
        body: 'A 40 mm black PVD steel case with an 18k gold crown, on a matching bracelet. Water resistant to 100 metres.',
      },
    ],
    specs: {
      case: '40 mm · black PVD steel & 18k gold',
      movement: 'Automatic · anti-magnetic',
      waterResistance: '100 m',
      powerReserve: '50 hours',
    },
  },
  {
    slug: 'rose-gold-black-dial-leather',
    brand: 'AURUM',
    name: 'Rose Gold Black-Dial Leather',
    ref: 'AU-002',
    material: '18k Rose Gold',
    dialColor: 'Black',
    finish: 'Polished rose gold',
    materialGroup: 'Solid gold',
    price: 8_400,
    image: '/images/collection/rose-gold-leather.webp',
    detailImage: '/images/collection/rose-gold-leather-detail.webp',
    tagline: 'Warm gold against dark leather.',
    description:
      'A rose gold case with a black dial and a silver arc, finished with a brown leather strap. Rose gold hands and markers pick up the case.',
    highlights: ['18k rose gold case', 'Black dial with a silver arc', 'Brown calfskin strap'],
    chapters: [
      {
        title: 'The dial',
        body: 'A black dial is crossed by a silver arc, with rose gold hands and baton markers. The date is left out, keeping the face symmetrical and calm.',
      },
      {
        title: 'The movement',
        body: 'A hand-wound calibre decorated with Geneva stripes and blued screws. It is designed to be wound each morning, like a small ritual.',
      },
      {
        title: 'The case',
        body: 'A 40 mm case in 18k rose gold, paired with a brown calfskin strap and a gold pin buckle. Water resistant to 30 metres.',
      },
    ],
    specs: {
      case: '40 mm · 18k rose gold',
      movement: 'Hand-wound',
      waterResistance: '30 m',
      powerReserve: '60 hours',
    },
  },
  {
    slug: 'diamond-steel-date',
    brand: 'Rolex',
    name: 'Diamond-Set Steel Date',
    ref: 'RX-004',
    material: 'Diamond-Set Steel',
    dialColor: 'Silver',
    finish: 'Diamond-set, polished',
    materialGroup: 'Diamond-set',
    price: 38_500,
    image: '/images/shop/rolex/diamond-steel-date.webp',
    detailImage: '/images/shop/rolex/diamond-steel-date-detail.webp',
    tagline: 'Brilliance without noise.',
    description:
      'A steel case and bracelet paved with brilliant-cut diamonds around a silver diamond dial. Black baton hands and markers keep the time easy to read against the stones.',
    highlights: [
      'Full diamond-set case and bracelet',
      'Silver diamond dial',
      'Black baton hands and date aperture',
    ],
    chapters: [
      {
        title: 'The dial',
        body: 'A silver dial is fully paved with diamonds, leaving only the black batons and hands to mark the time. The date sits under a steel-framed aperture at three o’clock.',
      },
      {
        title: 'The stones',
        body: 'Diamonds are set across the bezel, lugs and bracelet in a continuous field. The setting is kept low so the watch can still be worn every day.',
      },
      {
        title: 'The case',
        body: 'A 36 mm steel case, diamond-set by hand and polished to a mirror finish. Water resistant to 100 metres.',
      },
    ],
    specs: {
      case: '36 mm · diamond-set steel',
      movement: 'Automatic · date',
      waterResistance: '100 m',
      powerReserve: '55 hours',
    },
  },
  {
    slug: 'black-digital-smartwatch',
    brand: 'AURUM',
    name: 'Black Digital Smartwatch',
    ref: 'AU-004',
    material: 'Black Ceramic & Steel',
    dialColor: 'Black digital',
    finish: 'Matte black',
    materialGroup: 'Steel & ceramic',
    price: 4_900,
    image: '/images/collection/black-digital.webp',
    detailImage: '/images/collection/black-digital-detail.webp',
    tagline: 'Time, measured quietly.',
    description:
      'A black digital watch with a graphic dial and two crowns, worn on a black rubber strap. The display shows the time, date, day and a power reserve reading.',
    highlights: [
      'Digital display with day and date',
      'Black ceramic case and rubber strap',
      'Power reserve indicator',
    ],
    chapters: [
      {
        title: 'The display',
        body: 'A graphic digital dial shows the time, day and date, with a small power reserve reading at nine. The layout keeps the information legible without turning into a dashboard.',
      },
      {
        title: 'The module',
        body: 'A low-power digital quartz module, sealed against dust and moisture. It is designed to be left alone for days at a time.',
      },
      {
        title: 'The case',
        body: 'A 42 mm black ceramic and steel case with two crowns, on a black rubber strap. Water resistant to 50 metres.',
      },
    ],
    specs: {
      case: '42 mm · black ceramic & steel',
      movement: 'Digital quartz',
      waterResistance: '50 m',
      powerReserve: '10 days',
    },
  },
]

/**
 * Assembles the gallery views. The full frame stays a photograph; the macro
 * views become vector technical studies, because cropping a 1200px photo into
 * a dial close-up only magnifies soft pixels.
 */
function buildViews(watch: WatchSeed): WatchView[] {
  const detail = watch.detailImage || watch.image

  return [
    {
      label: 'Full',
      src: watch.image,
      position: '50% 50%',
      scale: 1,
      alt: `${watch.name} in ${watch.material}, full view`,
    },
    {
      label: 'Dial',
      src: detail,
      position: '50% 42%',
      scale: 1,
      alt: `${watch.name}, ${watch.dialColor.toLowerCase()} dial technical study`,
      study: 'dial',
    },
    {
      label: 'Case',
      src: watch.image,
      position: '50% 62%',
      scale: 1.22,
      alt: `${watch.name}, case cross-section technical study`,
      study: 'case',
    },
    {
      label: 'Detail',
      src: detail,
      position: '54% 44%',
      scale: 1.12,
      alt: `${watch.name}, movement technical study`,
      study: 'detail',
    },
  ]
}

export const watches: Watch[] = catalogue.map((watch) => ({
  ...watch,
  views: buildViews(watch),
}))

/** Highest price first, for any page that lists the catalogue by price. */
export const watchesByPrice: Watch[] = [...watches].sort((a, b) => b.price - a.price)

/** Brands present in the catalogue, AURUM first. */
export const brands: string[] = [...new Set(watches.map((watch) => watch.brand))].sort((a, b) => {
  if (a === 'AURUM') return -1
  if (b === 'AURUM') return 1
  return a.localeCompare(b)
})

/** Materials present in the catalogue, in featured order. */
export const materials: string[] = [...new Set(watches.map((watch) => watch.material))]

/** The cheapest piece in the catalogue — the hero's "starting from" figure. */
export const startingPrice: number = Math.min(...watches.map((watch) => watch.price))

export function getWatch(slug: string | undefined): Watch | undefined {
  return watches.find((watch) => watch.slug === slug)
}

/** Discount percentage, rounded. Zero when there is no valid original price. */
export function discountPercent(watch: Watch): number {
  if (!watch.originalPrice || watch.originalPrice <= watch.price) return 0
  return Math.round((1 - watch.price / watch.originalPrice) * 100)
}

/** An offer is live while it has an original price and its end date is ahead. */
export function isOnOffer(watch: Watch, now = Date.now()): boolean {
  if (!watch.originalPrice || watch.originalPrice <= watch.price) return false
  if (!watch.saleEndsAt) return true
  return new Date(`${watch.saleEndsAt}T23:59:59`).getTime() >= now
}

const priceFormat = new Intl.NumberFormat('en-US')
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
const offerDateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' })

export function formatPrice(price: number): string {
  return `CHF ${priceFormat.format(price)}`
}

export function formatSaleEnd(isoDate: string): string {
  return dateFormat.format(new Date(`${isoDate}T12:00:00`))
}

/** "12 December" — the calm date used inside the private offer panel. */
export function formatOfferEnd(isoDate: string): string {
  return offerDateFormat.format(new Date(`${isoDate}T12:00:00`))
}
