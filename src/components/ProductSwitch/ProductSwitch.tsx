import type { ButtonHTMLAttributes } from 'react'
import discoverImage from '../../assets/cards/discover.png'
import hopImage from '../../assets/cards/hop.png'
import { Icon } from '../Icon/Icon'
import styles from './ProductSwitch.module.css'

export type Product = 'discover' | 'hop'

const productName: Record<Product, string> = { discover: 'DISCOVER', hop: 'HOP' }
const productImage: Record<Product, string> = { discover: discoverImage, hop: hopImage }

type ProductSwitchProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> & {
  /* Det kort, der vises nu. Knappen skifter til det andet. */
  product: Product
  title: string
  subtitle: string
}

/*
 * Switch label (Type=Product) fra designsystemet. Det er en knap, der skifter kort, ikke en tænd/sluk-kontakt.
 * Navnet starter med den synlige tekst og siger, hvad der sker.
 */
export function ProductSwitch({ product, title, subtitle, type = 'button', className, ...rest }: ProductSwitchProps) {
  const other = product === 'discover' ? 'hop' : 'discover'
  return (
    <button
      type={type}
      aria-label={`${title}, ${subtitle}. Skift til ${productName[other]} kort`}
      className={[styles.productSwitch, className].filter(Boolean).join(' ')}
      {...rest}
    >
      <span className={styles.track} style={{ backgroundImage: `url(${productImage[product]})` }}>
        <span className={styles.knob}>
          <Icon name="switch" />
        </span>
      </span>
      <span className={styles.text}>
        <span className={styles.title}>{title}</span>
        <span className={styles.subtitle}>{subtitle}</span>
      </span>
    </button>
  )
}
