import type { AnchorHTMLAttributes, ReactNode } from 'react'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './Link.module.css'

export type LinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  children: ReactNode
  underline?: boolean
  iconStart?: IconName
  iconEnd?: IconName
}

export function Link({ children, underline = true, iconStart, iconEnd, className, ...rest }: LinkProps) {
  const classes = [styles.link, underline && styles.underline, className].filter(Boolean).join(' ')
  return (
    <a className={classes} {...rest}>
      {iconStart && <Icon name={iconStart} className={styles.icon} />}
      <span className={styles.label}>{children}</span>
      {iconEnd && <Icon name={iconEnd} className={styles.icon} />}
    </a>
  )
}
