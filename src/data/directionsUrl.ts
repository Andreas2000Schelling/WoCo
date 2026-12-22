import type { Attraction } from './attractions'

/* Rutevejledning i Google Maps. På mobil åbner linket appen, hvis den er installeret. */
export function directionsUrl({ coordinates }: Attraction) {
  return `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`
}
