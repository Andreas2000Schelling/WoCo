import type { NavigationItem } from '../components/Navigation/Navigation'
import { routes } from '../routes'

/* Hovedmenuen. Listen og kortet hører begge til "Attraktioner", som fører til den af dem, man står på. */
export function mainNavigation(currentHref: string) {
  const attractionsHref = currentHref === routes.map ? routes.map : routes.list
  const items: NavigationItem[] = [
    { label: 'Attraktioner', icon: 'attractions', href: attractionsHref },
    { label: 'Favoritter', icon: 'heart', href: routes.favorites },
    { label: 'Menu', icon: 'burger-menu', href: routes.menu },
  ]
  return {
    items: items.map((item) => ({ ...item, current: item.href === currentHref })),
    card: { label: 'DIT KORT', href: routes.chooseCard, active: true },
  }
}
