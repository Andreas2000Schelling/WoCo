import { Icon } from '../Icon/Icon'
import type { Product } from '../ProductSwitch/ProductSwitch'
import styles from './BenefitList.module.css'

type BenefitListProps = {
  product: Product
  benefits: string[]
  className?: string
}

/* Fordelene ved et kort med flueben i kortets farver. Bruges på "Vælg kort" og kvitteringen. */
export function BenefitList({ product, benefits, className }: BenefitListProps) {
  return (
    <ul className={[styles.list, styles[product], className].filter(Boolean).join(' ')}>
      {benefits.map((benefit) => (
        <li key={benefit} className={styles.benefit}>
          <span className={styles.check} aria-hidden="true">
            <Icon name="check" />
          </span>
          {benefit}
        </li>
      ))}
    </ul>
  )
}
