import type { InputHTMLAttributes, ReactNode } from 'react'
import styles from './Radio.module.css'

export type RadioProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: ReactNode
  /* Til højre i rækken, f.eks. betalingslogoer. */
  trailing?: ReactNode
}

/*
 * Radio button item fra designsystemet i en <label>, så hele rækken kan trykkes.
 * Læg dem i et <fieldset> med en <legend>, der stiller spørgsmålet.
 */
export function Radio({ label, trailing, className, ...inputProps }: RadioProps) {
  return (
    <label className={[styles.radio, className].filter(Boolean).join(' ')}>
      <input type="radio" className="visually-hidden" {...inputProps} />
      <span className={styles.circle} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
      {trailing}
    </label>
  )
}
