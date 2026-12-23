import discoverImage from '../assets/cards/discover.png'
import hopImage from '../assets/cards/hop.png'
import type { Product } from '../components/ProductSwitch/ProductSwitch'

/* Teksterne om de to kort. total er antallet af attraktioner i det rigtige kort, ikke i datasættet. */
type ProductText = {
  title: string
  subtitle: string
  total: string
  checkoutTitle: string
  checkoutText: string
  receiptTitle: string
  receiptBenefits: string[]
}

export const productImages: Record<Product, string> = { discover: discoverImage, hop: hopImage }

export const products: Record<Product, ProductText> = {
  discover: {
    title: 'DISCOVER KORT',
    subtitle: '80+ Attraktioner',
    total: '80+',
    checkoutTitle: 'Køb discover kort',
    checkoutText: '80+ attraktioner + fri offentlig transport',
    receiptTitle: 'DISCOVER CARD',
    receiptBenefits: [
      'Gratis entré til 80+ attraktioner',
      'Fri offentlig transport',
      'Gratis transport til og fra lufthavnen',
    ],
  },
  hop: {
    title: 'HOP KORT',
    subtitle: 'Indre by + Hop-busser',
    total: '40+',
    checkoutTitle: 'Køb hop kort',
    checkoutText: '40+ attraktioner + Hop-busser',
    receiptTitle: 'HOP CARD',
    receiptBenefits: ['Gratis entré til 40+ attraktioner', 'Fri adgang til Hop On - Hop Off-busser'],
  },
}

export const currencies = ['DKK', 'EUR', 'GBP', 'USD'] as const
export type Currency = (typeof currencies)[number]
export type Price = Record<Currency, number>

/* Aldersgrupperne på "Hvem skal med?", i den rækkefølge de vises. */
export const travellerOptions = [
  { type: 'adult', label: 'Voksen' },
  { type: 'junior', label: 'Junior', age: '12 - 15\u00a0år' },
  { type: 'child', label: 'Børn', age: '3 - 11\u00a0år' },
] as const satisfies { type: string; label: string; age?: string }[]
export type Traveller = (typeof travellerOptions)[number]['type']

type DurationOffer = { hours: number; prices: Record<Traveller, Price> }

const price = (DKK: number, EUR: number, GBP: number, USD: number): Price => ({ DKK, EUR, GBP, USD })

/* Priserne fra copenhagencard.com/view/prices, hentet 23. december 2026. */
export const durations: Record<Product, DurationOffer[]> = {
  discover: [
    { hours: 24, prices: { adult: price(599, 81, 68, 86), junior: price(399, 54, 45, 58), child: price(100, 14, 12, 15) } },
    { hours: 48, prices: { adult: price(879, 118, 99, 126), junior: price(499, 67, 56, 72), child: price(140, 19, 16, 21) } },
    { hours: 72, prices: { adult: price(1069, 143, 120, 154), junior: price(599, 81, 68, 86), child: price(180, 25, 21, 26) } },
    { hours: 96, prices: { adult: price(1259, 169, 141, 181), junior: price(699, 94, 79, 101), child: price(220, 30, 25, 32) } },
    { hours: 120, prices: { adult: price(1469, 197, 165, 211), junior: price(799, 107, 90, 115), child: price(260, 35, 30, 38) } },
  ],
  hop: [
    { hours: 24, prices: { adult: price(600, 81, 68, 86), junior: price(400, 54, 45, 58), child: price(100, 14, 12, 15) } },
    { hours: 48, prices: { adult: price(900, 121, 101, 129), junior: price(500, 67, 56, 72), child: price(140, 19, 16, 21) } },
    { hours: 72, prices: { adult: price(1100, 148, 124, 158), junior: price(600, 81, 68, 86), child: price(180, 25, 21, 26) } },
  ],
}

/* Den korteste varighed er den billigste og vises på "Vælg kort". */
function fromPrice(product: Product) {
  const { hours, prices } = durations[product][0]
  return { price: `${prices.adult.DKK} DKK / EUR ${prices.adult.EUR}`, duration: `${hours}-timers kort` }
}

type ProductOffer = {
  product: Product
  name: string
  benefits: string[]
  price: string
  duration: string
  highlight?: string
}

/* Indholdet på "Vælg kort". Fordelene er prototypens indhold. */
export const productOffers: ProductOffer[] = [
  {
    product: 'discover',
    name: 'DISCOVER',
    benefits: [
      'Ubegrænset offentlig transport og transport til og fra lufthavnen',
      'Gratis entré til 80+ attraktioner',
      'Tilgængelig i 24, 48, 72, 96 eller 120 timer',
    ],
    ...fromPrice('discover'),
    highlight: 'MEST VALGTE',
  },
  {
    product: 'hop',
    name: 'HOP',
    benefits: [
      'Ubegrænset adgang til Strommas Hop On - Hop Off-busser',
      'Gratis entré til 40+ attraktioner (Alle i byens centrum)',
      'Tilgængelig i 24, 48 og 72 timer',
    ],
    ...fromPrice('hop'),
  },
]
