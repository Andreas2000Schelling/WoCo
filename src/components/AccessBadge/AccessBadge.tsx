import type { InputHTMLAttributes } from 'react'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './AccessBadge.module.css'

export type AccessLevel = 'success' | 'warning' | 'error'

const levelIcon: Record<AccessLevel, IconName> = {
  success: 'success',
  warning: 'warning',
  error: 'error',
}

type AccessBadgeProps = {
  level: AccessLevel
  label: string
  className?: string
}

/* Statisk mærke på kort og attraktioner, f.eks. "Trinfri". Teksten bærer betydningen, ikke farven. */
export function AccessBadge({ level, label, className }: AccessBadgeProps) {
  return (
    <span className={[styles.badge, styles[level], className].filter(Boolean).join(' ')}>
      <Icon name={levelIcon[level]} className={styles.icon} />
      {label}
    </span>
  )
}

type AccessBadgeCheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & AccessBadgeProps

/* Valgbart mærke i Filtre: en rigtig checkbox, så valget kan betjenes med tastatur og skærmlæser. */
export function AccessBadgeCheckbox({ level, label, className, ...inputProps }: AccessBadgeCheckboxProps) {
  return (
    <label className={[styles.badge, styles.selectable, styles[level], className].filter(Boolean).join(' ')}>
      <input type="checkbox" className="visually-hidden" {...inputProps} />
      <Icon name={levelIcon[level]} className={styles.icon} />
      {label}
    </label>
  )
}
