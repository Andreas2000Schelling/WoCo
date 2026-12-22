import { Icon } from '../Icon/Icon'
import styles from './Stars.module.css'

/* Stjernerækken. Skærmlæsere hører tallet, ikke fem ikoner. */
export function Stars({ rating, max = 5 }: { rating: number; max?: number }) {
  return (
    <span className={styles.stars}>
      <span className="visually-hidden">{`${rating} ud af ${max} stjerner`}</span>
      {Array.from({ length: max }, (_, index) => (
        <Icon key={index} name="star" className={index < Math.round(rating) ? styles.on : styles.off} />
      ))}
    </span>
  )
}
