import type { ReactNode } from 'react'
import styles from './ActionBar.module.css'

type ActionBarProps = {
  label: string
  value: string
  /* Handlingen til højre, typisk en Button. */
  children: ReactNode
  className?: string
}

/*
 * "Toast" i designsystemet. Den bliver liggende i bunden af skærmen og forsvinder ikke,
 * så i koden er det en handlingslinje og ikke en toast-besked.
 */
export function ActionBar({ label, value, children, className }: ActionBarProps) {
  return (
    <div className={[styles.bar, className].filter(Boolean).join(' ')}>
      <p className={styles.info}>
        <span className={styles.label}>{label}</span> {value}
      </p>
      {children}
    </div>
  )
}
