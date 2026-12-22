import type { ButtonHTMLAttributes } from 'react'
import type { AccessLevel } from '../AccessBadge/AccessBadge'
import type { Product } from '../ProductSwitch/ProductSwitch'
import styles from './MapPin.module.css'

/* Pin badges fra designsystemet. Formen skifter med niveauet (cirkel, trekant, firkant), så det ikke kun er farven. */
function PinBadge({ level }: { level: AccessLevel }) {
  return (
    <svg className={`${styles.badge} ${styles[level]}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {level === 'success' && (
        <>
          <circle className={styles.badgeShape} cx="12" cy="12" r="11.08" />
          <path className={styles.badgeMark} d="M8 12.2727L10.7692 15.5455L15.3846 9" />
        </>
      )}
      {level === 'warning' && (
        <>
          <path className={styles.badgeShape} d="M12 1.5L22.8 22.5H1.2L12 1.5Z" />
          <path className={styles.badgeMark} d="M12 12.03V15.59M12 17.97H12.01" />
        </>
      )}
      {level === 'error' && (
        <>
          <rect className={styles.badgeShape} x="0.75" y="0.75" width="22.5" height="22.5" rx="2.8" />
          <path className={styles.badgeMark} d="M9 9L15 15M15 9L9 15" />
        </>
      )}
    </svg>
  )
}

type MapPinProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> & {
  name: string
  product: Product
  imageSrc: string
  access: { level: AccessLevel; label: string }
}

/*
 * Map pins fra designsystemet. Pinden er en knap, der åbner attraktionen.
 * Navnet siger både sted og tilgængelighed, f.eks. "Tivoli, trinfri".
 */
export function MapPin({ name, product, imageSrc, access, type = 'button', className, ...rest }: MapPinProps) {
  return (
    <button
      type={type}
      aria-label={`${name}, ${access.label.toLowerCase()}`}
      className={[styles.pin, styles[product], className].filter(Boolean).join(' ')}
      {...rest}
    >
      <svg className={styles.shape} viewBox="0 0 72 81" aria-hidden="true" focusable="false">
        <path d="M36 0C55.8823 0 72 16.1177 72 36C72 52.6004 60.7632 66.5738 45.4814 70.7354L36 81L26.5176 70.7354C11.2363 66.5735 0 52.6001 0 36C0 16.1177 16.1177 0 36 0Z" />
      </svg>
      <img className={styles.photo} src={imageSrc} alt="" />
      <PinBadge level={access.level} />
    </button>
  )
}
