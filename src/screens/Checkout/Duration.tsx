import { DurationPicker } from '../../components/DurationPicker/DurationPicker'
import type { Order } from '../../data/order'
import { durations } from '../../data/products'
import { navigate, routes } from '../../routes'
import { CheckoutLayout } from './CheckoutLayout'
import styles from './Duration.module.css'
import { TotalBar } from './TotalBar'

type DurationProps = {
  order: Order
  onChange: (order: Order) => void
}

/* "Kort varighed" fra prototypen. */
export function Duration({ order, onChange }: DurationProps) {
  return (
    <CheckoutLayout
      product={order.product}
      step={1}
      stepName="Kortets gyldighedsperiode"
      title="Hvor længe skal du bruge kortet?"
      backHref={routes.chooseCard}
      footer={<TotalBar order={order} onContinue={() => navigate(routes.travellers)} />}
    >
      <div className={styles.panel}>
        <DurationPicker
          label="Antal timer"
          options={durations[order.product].map(({ hours }) => hours)}
          value={order.hours}
          onChange={(hours) => onChange({ ...order, hours })}
        />
      </div>
    </CheckoutLayout>
  )
}
