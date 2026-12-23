import { useSyncExternalStore } from 'react'

/* Adresserne ligger efter # i URL'en, så tilbageknappen virker uden et routerbibliotek. */
export const routes = {
  home: '#/',
  onboarding: '#/behov',
  list: '#/liste',
  map: '#/kort',
  favorites: '#/favoritter',
  menu: '#/menu',
  chooseCard: '#/vaelg-kort',
  /* Fælles start på adresserne i købsflowet. */
  checkout: '#/koeb/',
  duration: '#/koeb/varighed',
  travellers: '#/koeb/personer',
  details: '#/koeb/oplysninger',
  payment: '#/koeb/betaling',
  receipt: '#/koeb/kvittering',
  attraction: (id: string) => `#/attraktion/${id}`,
  reviews: (id: string) => `#/attraktion/${id}/anmeldelser`,
}

/* Sandt, når brugeren har skiftet skærm i appen, så der er noget at gå tilbage til. */
let hasNavigated = false
window.addEventListener('hashchange', () => {
  hasNavigated = true
})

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

/* Skifter skærm uden at lægge den gamle i historikken, så tilbageknappen ikke fører dertil. */
export function replaceRoute(route: string) {
  window.location.replace(route)
}

/* Åbnes en skærm direkte fra et link, fører tilbageknappen til fallback i stedet for ud af appen. */
export function goBack(fallback: string = routes.list) {
  if (hasNavigated) window.history.back()
  else navigate(fallback)
}
