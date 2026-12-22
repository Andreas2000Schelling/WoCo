import type { Product } from '../components/ProductSwitch/ProductSwitch'

/* Teksterne om de to kort. total er antallet af attraktioner i det rigtige kort, ikke i datasættet. */
export const products: Record<Product, { title: string; subtitle: string; total: string }> = {
  discover: { title: 'DISCOVER KORT', subtitle: '80+ Attraktioner', total: '80+' },
  hop: { title: 'HOP KORT', subtitle: 'Indre by + Hop-busser', total: '40+' },
}
