import { useId } from 'react'
import { CurrencySelect } from '../../components/CurrencySelect/CurrencySelect'
import { Stepper } from '../../components/Stepper/Stepper'
import { formatPrice, lineItems, maxChildren, setTravellers, unitPrices, type Order } from '../../data/order'
import { travellerOptions } from '../../data/products'
import { navigate, routes } from '../../routes'
import { CheckoutLayout } from './CheckoutLayout'
import { TotalBar } from './TotalBar'
import styles from './Travellers.module.css'

type TravellersProps = {
  order: Order
  onChange: (order: Order) => void
}

/* "Hvem skal med?" fra prototypen. */
export function Travellers({ order, onChange }: TravellersProps) {
  const currencyId = useId()
  const prices = unitPrices(order)

  return (
    <CheckoutLayout
      product={order.product}
      step={2}
      stepName="Antal deltagere"
      title="Hvem skal med?"
      backHref={routes.duration}
      footer={
        <TotalBar
          order={order}
          disabled={lineItems(order).length === 0}
          onContinue={() => navigate(routes.details)}
        />
      }
    >
      <div className={styles.row}>
        <span id={currencyId} className={styles.label}>
          Valuta
        </span>
        <CurrencySelect
          labelId={currencyId}
          value={order.currency}
          onChange={(currency) => onChange({ ...order, currency })}
        />
      </div>
      <ul className={styles.travellers}>
        {travellerOptions.map((option) => {
          const { type, label } = option
          return (
            <li key={type} className={styles.row}>
              <div>
                <p className={styles.label}>{'age' in option ? `${label} (${option.age})` : label}</p>
                <p className={styles.price}>{formatPrice(prices[type][order.currency], order.currency)}</p>
              </div>
              <Stepper
                label={label}
                value={order.travellers[type]}
                max={type === 'child' ? maxChildren(order.travellers) : undefined}
                onChange={(count) => onChange(setTravellers(order, type, count))}
              />
            </li>
          )
        })}
      </ul>
      <section className={styles.info}>
        <h2 className={styles.label}>Børn 3 - 11 år skal have deres eget kort</h2>
        <p className={styles.infoText}>
          Én voksen kan have op til 2 børn under 12 år med på børnekort. Husk at tilføje børnekort (3–11 år) til
          bestillingen. Medbringer du flere børn, skal du købe et juniorkort.
        </p>
      </section>
    </CheckoutLayout>
  )
}
