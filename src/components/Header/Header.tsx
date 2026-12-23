import { IconButton } from '../IconButton/IconButton'
import { ProductSwitch, type Product } from '../ProductSwitch/ProductSwitch'
import styles from './Header.module.css'

type HeaderProps = {
  product: Product
  title: string
  subtitle: string
  onSwitchProduct: () => void
  onSearch: () => void
  className?: string
}

/*
 * Header fra designsystemet (Version=Default): kortskift til venstre, søgning til højre.
 * Søgeknappen er 44 px i stedet for Figmas 36 px, så den er lettere at ramme.
 */
export function Header({ product, title, subtitle, onSwitchProduct, onSearch, className }: HeaderProps) {
  return (
    <header className={[styles.header, className].filter(Boolean).join(' ')}>
      <ProductSwitch product={product} title={title} subtitle={subtitle} onClick={onSwitchProduct} />
      <IconButton label="Søg" icon="search" className={styles.search} onClick={onSearch} aria-haspopup="dialog" />
    </header>
  )
}
