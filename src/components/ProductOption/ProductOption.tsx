import { useId, type ReactNode } from 'react'
import discoverImage from '../../assets/cards/discover.png'
import hopImage from '../../assets/cards/hop.png'
import type { Product } from '../ProductSwitch/ProductSwitch'
import { Icon } from '../Icon/Icon'
import styles from './ProductOption.module.css'

const productImage: Record<Product, string> = { discover: discoverImage, hop: hopImage }

type ProductOptionProps = {
  product: Product
  name: string
  benefits: string[]
  price: string
  duration: string
  /* F.eks. "MEST VALGTE". Et mærke, ikke en knap. */
  highlight?: string
  /* Link under fordelene, f.eks. Link til attraktionerne. */
  link?: ReactNode
  /* Købsknappen. Købsflowet er ikke med i v1, så skærmen bestemmer, hvad den gør. */
  action?: ReactNode
  className?: string
}

/* Option fra designsystemet (Kort=Discover/Hop): et kort på "Vælg kort". */
export function ProductOption({
  product,
  name,
  benefits,
  price,
  duration,
  highlight,
  link,
  action,
  className,
}: ProductOptionProps) {
  const titleId = useId()
  return (
    <article
      aria-labelledby={titleId}
      className={[styles.option, styles[product], className].filter(Boolean).join(' ')}
    >
      {highlight && <p className={styles.highlight}>{highlight}</p>}
      <div className={styles.header}>
        <img className={styles.image} src={productImage[product]} alt="" />
        <h2 id={titleId} className={styles.name}>
          {name}
        </h2>
      </div>
      <div className={styles.benefits}>
        <ul className={styles.list}>
          {benefits.map((benefit) => (
            <li key={benefit} className={styles.benefit}>
              <span className={styles.check} aria-hidden="true">
                <Icon name="check" />
              </span>
              {benefit}
            </li>
          ))}
        </ul>
        {link}
      </div>
      <div className={styles.purchase}>
        <p className={styles.priceDetails}>
          <span className={styles.price}>{price}</span>
          <span className={styles.duration}>{duration}</span>
        </p>
        {action}
      </div>
    </article>
  )
}
