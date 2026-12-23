import type { InputHTMLAttributes, ReactNode } from 'react'
import styles from './Switch.module.css'

export type SwitchProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'role'> & {
  label: ReactNode
}

/* .Switch item (Variant=Regular) fra designsystemet: tænd/sluk med teksten til venstre. */
export function Switch({ label, className, ...inputProps }: SwitchProps) {
  return (
    <label className={[styles.switch, className].filter(Boolean).join(' ')}>
      <span>{label}</span>
      <input type="checkbox" role="switch" className="visually-hidden" {...inputProps} />
      <span className={styles.track} aria-hidden="true" />
    </label>
  )
}
