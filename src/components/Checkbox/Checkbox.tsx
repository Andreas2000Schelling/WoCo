import type { InputHTMLAttributes, ReactNode } from 'react'
import { Icon } from '../Icon/Icon'
import styles from './Checkbox.module.css'

/* Den synlige boks. Bruges også af Selector. Selve input'et ligger skjult ved siden af. */
export function CheckboxBox({ className }: { className?: string }) {
  return (
    <span className={[styles.box, className].filter(Boolean).join(' ')} aria-hidden="true">
      <Icon name="check" className={styles.check} />
    </span>
  )
}

export type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: ReactNode
}

/* Checkbox label fra designsystemet: en rigtig checkbox i en <label>, så hele rækken kan trykkes. */
export function Checkbox({ label, className, ...inputProps }: CheckboxProps) {
  return (
    <label className={[styles.checkbox, className].filter(Boolean).join(' ')}>
      <input type="checkbox" className="visually-hidden" {...inputProps} />
      <CheckboxBox />
      <span>{label}</span>
    </label>
  )
}
