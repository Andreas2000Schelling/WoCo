import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './Link.module.css'

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  children: ReactNode
  underline?: boolean
  /* small er 13 px som på Option. */
  size?: 'default' | 'small'
  iconStart?: IconName
  iconEnd?: IconName
}

export function Link({ children, underline = true, size = 'default', iconStart, iconEnd, className, ...rest }: LinkProps) {
  const classes = [styles.link, underline && styles.underline, size === 'small' && styles.small, className].filter(Boolean).join(' ')
  return (
    <a className={classes} {...rest}>
      {iconStart && <Icon name={iconStart} className={styles.icon} />}
      <span className={styles.label}>{children}</span>
      {iconEnd && <Icon name={iconEnd} className={styles.icon} />}
    </a>
  )
}
