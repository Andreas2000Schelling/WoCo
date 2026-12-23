import type { Product } from '../components/ProductSwitch/ProductSwitch'
import { durations, travellerOptions, type Currency, type Price, type Traveller } from './products'

export type PaymentMethod = 'apple-pay' | 'mobilepay' | 'card'

export type Order = {
  product: Product
  hours: number
  currency: Currency
  travellers: Record<Traveller, number>
  name: string
  email: string
  emailRepeat: string
  termsAccepted: boolean
  paymentMethod: PaymentMethod
}

export type LineItem = { type: Traveller; label: string; count: number; amount: number }

export function newOrder(product: Product): Order {
  return {
    product,
    hours: 72,
    currency: 'DKK',
    travellers: { adult: 0, junior: 0, child: 0 },
    name: '',
    email: '',
    emailRepeat: '',
    termsAccepted: false,
    paymentMethod: 'apple-pay',
  }
}

/* Priserne pr. person i den valgte varighed. */
export function unitPrices({ product, hours }: Order): Record<Traveller, Price> {
  const offers = durations[product]
  return (offers.find((offer) => offer.hours === hours) ?? offers[0]).prices
}

/* En voksen kan højst have to børnekort med. Flere børn skal have juniorkort. */
export const maxChildren = (travellers: Order['travellers']) => 2 * travellers.adult

/* Ændrer et antal. Bliver der færre voksne, følger antallet af børn med ned. */
export function setTravellers(order: Order, type: Traveller, count: number): Order {
  const travellers = { ...order.travellers, [type]: Math.max(0, count) }
  travellers.child = Math.min(travellers.child, maxChildren(travellers))
  return { ...order, travellers }
}

export function lineItems(order: Order): LineItem[] {
  const prices = unitPrices(order)
  return travellerOptions
    .map(({ type, label }) => {
      const count = order.travellers[type]
      return { type, label, count, amount: count * prices[type][order.currency] }
    })
    .filter(({ count }) => count > 0)
}

export const orderTotal = (order: Order) => lineItems(order).reduce((sum, { amount }) => sum + amount, 0)

const wholeNumber = new Intl.NumberFormat('da-DK', { maximumFractionDigits: 0 })

/* "1.069 kr." eller "EUR 143". Mellemrummet er hårdt, så beløbet ikke deles over to linjer. */
export function formatPrice(amount: number, currency: Currency) {
  const number = wholeNumber.format(amount)
  return currency === 'DKK' ? `${number}\u00a0kr.` : `${currency}\u00a0${number}`
}

export type DetailField = 'name' | 'email' | 'emailRepeat'

const normalizeEmail = (email: string) => email.trim().toLowerCase()

/* Fejlene i "Dine oplysninger". Et felt uden fejl er ikke med. */
export function detailErrors({ name, email, emailRepeat }: Order): Partial<Record<DetailField, string>> {
  const errors: Partial<Record<DetailField, string>> = {}
  if (!name.trim()) errors.name = 'Skriv dit fulde navn'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Skriv en gyldig email, f.eks. navn@mail.dk'
  if (!emailRepeat.trim()) errors.emailRepeat = 'Skriv din email igen'
  else if (normalizeEmail(email) !== normalizeEmail(emailRepeat)) errors.emailRepeat = 'De to emails er ikke ens'
  return errors
}

export const detailsComplete = (order: Order) =>
  order.termsAccepted && Object.keys(detailErrors(order)).length === 0
