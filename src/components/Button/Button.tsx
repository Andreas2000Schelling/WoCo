import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './Button.module.css'

export type ButtonVariant = 'default' | 'outline' | 'transparent'

type CommonProps = {
  children: ReactNode
  variant?: ButtonVariant
  size?: 'default' | 'small'
  iconStart?: IconName
  iconEnd?: IconName
  className?: string
}

/* Med href bliver den et link (navigation). Uden href bliver den en knap (handling). */
type AsLink = CommonProps & { href: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps>
type AsButton = CommonProps & { href?: undefined } & Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps>

export type ButtonProps = AsLink | AsButton

export function Button(props: ButtonProps) {
  const { children, variant = 'default', size = 'default', iconStart, iconEnd, className, ...rest } = props
  const classes = [styles.button, styles[variant], size === 'small' && styles.small, className].filter(Boolean).join(' ')
  const content = (
    <>
      {iconStart && <Icon name={iconStart} />}
      <span>{children}</span>
      {iconEnd && <Icon name={iconEnd} />}
    </>
  )

  if (rest.href !== undefined) {
    return (
      <a className={classes} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    )
  }

  const { type = 'button', ...buttonRest } = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return (
    <button type={type} className={classes} {...buttonRest}>
      {content}
    </button>
  )
}
