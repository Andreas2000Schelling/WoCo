import { useId } from 'react'
import styles from './ProgressBar.module.css'

type ProgressBarProps = {
  /* Synlig tekst, der også er bjælkens navn, f.eks. "1/2 trin". */
  label: string
  value: number
  max?: number
  className?: string
}

export function ProgressBar({ label, value, max = 1, className }: ProgressBarProps) {
  const id = useId()
  return (
    <div className={[styles.progress, className].filter(Boolean).join(' ')}>
      <span id={id} className={styles.label}>
        {label}
      </span>
      <progress className={styles.bar} value={value} max={max} aria-labelledby={id} />
    </div>
  )
}
