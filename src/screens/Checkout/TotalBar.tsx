import { Button } from '../../components/Button/Button'
import { formatPrice, orderTotal, type Order } from '../../data/order'
import styles from './TotalBar.module.css'

type TotalBarProps = {
  order: Order
  disabled?: boolean
  onContinue?: () => void
  /* Med formId sender knappen formularen i stedet, så Enter i et felt også virker. */
  formId?: string
}

/* Totalen og "Fortsæt" i bunden af de første tre trin. */
export function TotalBar({ order, disabled, onContinue, formId }: TotalBarProps) {
  const total = orderTotal(order)
  return (
    <div className={styles.bar}>
      <p className={styles.total}>
        <span className={styles.label}>Total</span>
        <span className={styles.amount} data-empty={total === 0}>
          {formatPrice(total, order.currency)}
        </span>
      </p>
      <Button
        iconEnd="arrow"
        type={formId ? 'submit' : 'button'}
        form={formId}
        disabled={disabled}
        onClick={onContinue}
      >
        Fortsæt
      </Button>
    </div>
  )
}
