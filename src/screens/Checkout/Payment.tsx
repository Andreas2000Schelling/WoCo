import { useState, type FormEvent, type ReactNode } from 'react'
import applePay from '../../assets/payment/apple-pay.png'
import mastercard from '../../assets/payment/mastercard.png'
import mobilepay from '../../assets/payment/mobilepay.png'
import visa from '../../assets/payment/visa.png'
import { Button } from '../../components/Button/Button'
import { Field } from '../../components/Field/Field'
import { OrderSummary } from '../../components/OrderSummary/OrderSummary'
import { Radio } from '../../components/Radio/Radio'
import { formatPrice, lineItems, orderTotal, type Order, type PaymentMethod } from '../../data/order'
import { navigate, routes } from '../../routes'
import { CheckoutLayout } from './CheckoutLayout'
import styles from './Payment.module.css'

/* Logoernes mål er fra prototypen. Navnet står i teksten, så de er dekorative. */
const methods: { value: PaymentMethod; label: string; logos: ReactNode }[] = [
  { value: 'apple-pay', label: 'Apple Pay', logos: <img src={applePay} alt="" width={58} height={24} /> },
  { value: 'mobilepay', label: 'MobilePay', logos: <img src={mobilepay} alt="" width={30} height={30} /> },
  {
    value: 'card',
    label: 'Kort',
    logos: (
      <span className={styles.logos}>
        <img src={visa} alt="Visa" width={74} height={24} />
        <img src={mastercard} alt="Mastercard" width={31} height={24} />
      </span>
    ),
  },
]

type PaymentProps = {
  order: Order
  onChange: (order: Order) => void
}

/* "Betaling" fra prototypen. Det er en demo, så der bliver ikke bedt om kortoplysninger. */
export function Payment({ order, onChange }: PaymentProps) {
  const [voucher, setVoucher] = useState('')
  const [voucherRejected, setVoucherRejected] = useState(false)

  function addVoucher(event: FormEvent) {
    event.preventDefault()
    /* Der findes ingen koder i demoen. */
    setVoucherRejected(true)
  }

  return (
    <CheckoutLayout
      product={order.product}
      step={4}
      stepName="Betaling"
      title="Vælg betalingsmetode"
      backHref={routes.details}
      closable={false}
      tallFooter
      footer={
        <div className={styles.checkout}>
          <OrderSummary items={lineItems(order)} currency={order.currency} />
          <p className={styles.total}>
            <span>Total</span>
            <span className={styles.amount}>{formatPrice(orderTotal(order), order.currency)}</span>
          </p>
          <Button iconEnd="cart" onClick={() => navigate(routes.receipt)}>
            Til betaling
          </Button>
        </div>
      }
    >
      <div role="radiogroup" aria-label="Betalingsmetode" className={styles.methods}>
        {methods.map(({ value, label, logos }) => (
          <Radio
            key={value}
            name="paymentMethod"
            value={value}
            label={label}
            trailing={logos}
            checked={order.paymentMethod === value}
            onChange={() => onChange({ ...order, paymentMethod: value })}
          />
        ))}
      </div>
      <form className={styles.voucher} onSubmit={addVoucher}>
        <h2 className={styles.voucherTitle}>Har du en voucher?</h2>
        <div className={styles.voucherRow}>
          <Field
            label="Kode"
            help="Koden står på din voucher."
            autoComplete="off"
            className={styles.voucherField}
            value={voucher}
            error={voucherRejected ? 'Koden findes ikke' : undefined}
            onChange={(event) => {
              setVoucher(event.target.value)
              setVoucherRejected(false)
            }}
          />
          <Button type="submit" size="small" iconEnd="plus" disabled={voucher.trim() === ''}>
            Tilføj
          </Button>
        </div>
      </form>
      <p className={styles.note}>Demo: Der bliver ikke trukket penge.</p>
    </CheckoutLayout>
  )
}
