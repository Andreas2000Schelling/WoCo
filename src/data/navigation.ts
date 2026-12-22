import type { NavigationItem } from '../components/Navigation/Navigation'
import { routes } from '../routes'

/* Hovedmenuen på listen og kortet. "Attraktioner" er den skærm, man står på. */
export function mainNavigation(currentHref: string) {
  const items: NavigationItem[] = [
    { label: 'Attraktioner', icon: 'attractions', href: currentHref, current: true },
    { label: 'Favoritter', icon: 'heart', href: routes.favorites },
    { label: 'Menu', icon: 'burger-menu', href: routes.menu },
  ]
  return { items, card: { label: 'DIT KORT', href: routes.chooseCard, active: true } }
}
