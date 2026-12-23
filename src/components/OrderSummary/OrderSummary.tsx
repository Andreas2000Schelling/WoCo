import type { LineItem } from '../../data/order'
import { formatPrice } from '../../data/order'
import type { Currency } from '../../data/products'
import { NumberBadge } from '../NumberBadge/NumberBadge'
import styles from './OrderSummary.module.css'

type OrderSummaryProps = {
  items: LineItem[]
  currency: Currency
  className?: string
}

/* "Ordre overblik" fra prototypen: antal, aldersgruppe og beløb for hver linje. */
export function OrderSummary({ items, currency, className }: OrderSummaryProps) {
  return (
    <section className={[styles.summary, className].filter(Boolean).join(' ')}>
      <h2 className={styles.title}>Ordreoverblik</h2>
      <ul className={styles.items}>
        {items.map(({ type, label, count, amount }) => (
          <li key={type} className={styles.item}>
            <NumberBadge value={count} />
            <span className={styles.label}>
              <span className="visually-hidden">{count} × </span>
              {label}
            </span>
            <span>{formatPrice(amount, currency)}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
