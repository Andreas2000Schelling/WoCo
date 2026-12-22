import { Icon, type IconName } from '../Icon/Icon'
import styles from './Navigation.module.css'

export type NavigationItem = {
  label: string
  icon: IconName
  href: string
  current?: boolean
}

type NavigationProps = {
  items: NavigationItem[]
  /* Den runde knap til højre ("DIT KORT"). */
  card: { label: string; href: string; active?: boolean }
  className?: string
}

/*
 * Navigation fra designsystemet: menupunkter (.Menu_item) og kortstatus (.Card_Status).
 * Det er links i en <nav>. Det aktive punkt har aria-current="page".
 */
export function Navigation({ items, card, className }: NavigationProps) {
  return (
    <nav aria-label="Hovedmenu" className={[styles.navigation, className].filter(Boolean).join(' ')}>
      <ul className={styles.menu}>
        {items.map((item) => (
          <li key={item.href}>
            <a href={item.href} className={styles.item} aria-current={item.current ? 'page' : undefined}>
              <Icon name={item.icon} />
              <span className={styles.label}>{item.label}</span>
            </a>
          </li>
        ))}
      </ul>
      <a href={card.href} className={styles.card}>
        {card.active && (
          <svg className={styles.cardCheck} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <circle cx="8" cy="8" r="7" />
            <path d="M5 8.2L7 10.2L11 6" />
          </svg>
        )}
        <span className={styles.cardLabel}>{card.label}</span>
      </a>
    </nav>
  )
}
