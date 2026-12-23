import { useId, useState } from 'react'
import { Field } from '../../components/Field/Field'
import { OrderSummary } from '../../components/OrderSummary/OrderSummary'
import { Switch } from '../../components/Switch/Switch'
import { detailErrors, detailsComplete, lineItems, type DetailField, type Order } from '../../data/order'
import { navigate, routes } from '../../routes'
import { CheckoutLayout } from './CheckoutLayout'
import styles from './Details.module.css'
import { TotalBar } from './TotalBar'

type DetailsProps = {
  order: Order
  onChange: (order: Order) => void
}

/* "Dine oplysninger" fra prototypen. */
export function Details({ order, onChange }: DetailsProps) {
  const formId = useId()
  const [visited, setVisited] = useState<DetailField[]>([])
  const errors = detailErrors(order)

  /* En fejl vises først, når man har forladt feltet, så man ikke bliver rettet, mens man skriver. */
  const fieldProps = (field: DetailField) => ({
    name: field,
    value: order[field],
    error: visited.includes(field) ? errors[field] : undefined,
    required: true,
    onChange: (event: { target: { value: string } }) => onChange({ ...order, [field]: event.target.value }),
    onBlur: () => setVisited((current) => (current.includes(field) ? current : [...current, field])),
  })

  return (
    <CheckoutLayout
      product={order.product}
      step={3}
      stepName="Kortholders oplysninger"
      title="Dine oplysninger"
      backHref={routes.travellers}
      footer={<TotalBar order={order} disabled={!detailsComplete(order)} formId={formId} />}
    >
      <form
        id={formId}
        noValidate
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault()
          navigate(routes.payment)
        }}
      >
        <div className={styles.fields}>
          <Field
            label="Dit fulde navn"
            help="Navnet på den, der køber kortene."
            autoComplete="name"
            {...fieldProps('name')}
          />
          <Field
            label="Din email"
            help="Hertil sendes bekræftelsen på dit køb."
            type="email"
            autoComplete="email"
            {...fieldProps('email')}
          />
          <Field
            label="Bekræft email"
            help="Skriv din email igen, så vi er sikre på, at den er rigtig."
            iconStart="mail"
            type="email"
            autoComplete="email"
            {...fieldProps('emailRepeat')}
          />
        </div>
        <OrderSummary items={lineItems(order)} currency={order.currency} />
        <Switch
          label="Accepter vilkår & betingelser"
          checked={order.termsAccepted}
          onChange={(event) => onChange({ ...order, termsAccepted: event.target.checked })}
        />
        <p className={styles.note}>Demo: Dine oplysninger bliver hverken sendt eller gemt.</p>
      </form>
    </CheckoutLayout>
  )
}
