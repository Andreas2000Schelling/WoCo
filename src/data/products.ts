import type { Product } from '../components/ProductSwitch/ProductSwitch'

/* Teksterne om de to kort. total er antallet af attraktioner i det rigtige kort, ikke i datasættet. */
export const products: Record<Product, { title: string; subtitle: string; total: string }> = {
  discover: { title: 'DISCOVER KORT', subtitle: '80+ Attraktioner', total: '80+' },
  hop: { title: 'HOP KORT', subtitle: 'Indre by + Hop-busser', total: '40+' },
}

type ProductOffer = {
  product: Product
  name: string
  benefits: string[]
  price: string
  duration: string
  highlight?: string
}

/* Indholdet på "Vælg kort". Priser og fordele er prototypens demoindhold. */
export const productOffers: ProductOffer[] = [
  {
    product: 'discover',
    name: 'DISCOVER',
    benefits: [
      'Ubegrænset offentlig transport og transport til og fra lufthavnen',
      'Gratis entré til 80+ attraktioner',
      'Tilgængelig i 24, 48, 72, 96 eller 120 timer',
    ],
    price: '589 DKK / EUR 79',
    duration: '24-timers kort',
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
    price: '600 DKK / EUR 81',
    duration: '24-timers kort',
  },
]
