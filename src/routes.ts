import { useSyncExternalStore } from 'react'

/* Adresserne ligger efter # i URL'en, så tilbageknappen virker uden et routerbibliotek. */
export const routes = {
  list: '#/liste',
  map: '#/kort',
  search: '#/soegning',
  favorites: '#/favoritter',
  menu: '#/menu',
  chooseCard: '#/vaelg-kort',
  attraction: (id: string) => `#/attraktion/${id}`,
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export function useRoute() {
  return useSyncExternalStore(subscribe, () => window.location.hash)
}

export function navigate(route: string) {
  window.location.hash = route
}
