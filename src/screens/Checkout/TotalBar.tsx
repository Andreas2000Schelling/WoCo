import { Button } from '../../components/Button/Button'
import { formatPrice, orderTotal, type Order } from '../../data/order'
import styles from './TotalBar.module.css'

type TotalBarProps = {
  order: Order
  disabled?: boolean
  onContinue: () => void
}

/* Totalen og "Fortsæt" i bunden af de første tre trin. */
export function TotalBar({ order, disabled, onContinue }: TotalBarProps) {
  const total = orderTotal(order)
  return (
    <div className={styles.bar}>
      <p className={styles.total}>
        <span className={styles.label}>Total</span>
        <span className={styles.amount} data-empty={total === 0}>
          {formatPrice(total, order.currency)}
        </span>
      </p>
      <Button iconEnd="arrow" disabled={disabled} onClick={onContinue}>
        Fortsæt
      </Button>
    </div>
  )
}
