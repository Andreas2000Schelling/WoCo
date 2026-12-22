import { Icon } from '../Icon/Icon'
import styles from './ReviewSummary.module.css'

type ReviewSummaryProps = {
  score: number
  count: number
  className?: string
}

/* Samlet bedømmelse over anmeldelserne, f.eks. "★ 3,5 | 12 anmeldelser". */
export function ReviewSummary({ score, count, className }: ReviewSummaryProps) {
  return (
    <p className={[styles.summary, className].filter(Boolean).join(' ')}>
      <Icon name="star" className={styles.star} />
      <span className={styles.score}>
        <span className="visually-hidden">Bedømmelse </span>
        {score.toLocaleString('da-DK')}
        <span className="visually-hidden"> ud af 5,</span>
      </span>
      <span className={styles.divider} aria-hidden="true" />
      <span className={styles.count}>{`${count} anmeldelser`}</span>
    </p>
  )
}
