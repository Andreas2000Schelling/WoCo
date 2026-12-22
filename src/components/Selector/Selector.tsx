import type { InputHTMLAttributes, ReactNode } from 'react'
import { CheckboxBox } from '../Checkbox/Checkbox'
import styles from './Selector.module.css'

export type SelectorProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: ReactNode
}

/*
 * Selector fra designsystemet: et stort valgfelt med en checkbox, f.eks. "Kørestol eller el-kørestol".
 * Flere kan vælges. Læg dem i et <fieldset> med en <legend>, der stiller spørgsmålet.
 */
export function Selector({ label, className, ...inputProps }: SelectorProps) {
  return (
    <label className={[styles.selector, className].filter(Boolean).join(' ')}>
      <input type="checkbox" className="visually-hidden" {...inputProps} />
      <CheckboxBox />
      <span className={styles.label}>{label}</span>
    </label>
  )
}
