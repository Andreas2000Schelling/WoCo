import type { ButtonHTMLAttributes } from 'react'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './IconButton.module.css'

export type IconButtonVariant = 'default' | 'outline' | 'transparent'

export type IconButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'> & {
  /* Knappen har kun et ikon, så navnet er påkrævet, f.eks. "Luk" eller "Gem Tivoli som favorit". */
  label: string
  icon: IconName
  /* Ikon, der vises, når knappen er slået til (aria-pressed), f.eks. et udfyldt hjerte. */
  pressedIcon?: IconName
  variant?: IconButtonVariant
}

export function IconButton({
  label,
  icon,
  pressedIcon,
  variant = 'outline',
  type = 'button',
  className,
  ...rest
}: IconButtonProps) {
  const pressed = rest['aria-pressed'] === true || rest['aria-pressed'] === 'true'
  const classes = [styles.iconButton, styles[variant], className].filter(Boolean).join(' ')

  return (
    <button type={type} aria-label={label} className={classes} {...rest}>
      <Icon name={pressed && pressedIcon ? pressedIcon : icon} />
    </button>
  )
}
