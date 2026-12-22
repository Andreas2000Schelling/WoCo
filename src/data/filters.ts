import type { AccessLevel } from '../components/AccessBadge/AccessBadge'
import type { Attraction } from './attractions'

export type Feature = 'step-free-entrance' | 'entrance-ramp' | 'elevator' | 'accessible-toilet' | 'accessible-parking'
export type Need = 'wheelchair' | 'walker' | 'stroller' | 'injury' | 'accessible-toilet'

export type Filters = {
  needs: Need[]
  features: Feature[]
  levels: AccessLevel[]
}

export const noFilters: Filters = { needs: [], features: [], levels: [] }

type Option<Value> = { value: Value; label: string }

/* label bruges i onboarding, tag er den korte tekst på mærkerne. */
export const needOptions: (Option<Need> & { tag: string })[] = [
  { value: 'wheelchair', label: 'Kørestol eller el-kørestol', tag: 'Kørestol' },
  { value: 'walker', label: 'Rollator eller stok', tag: 'Rollator eller stok' },
  { value: 'stroller', label: 'Barnevogn', tag: 'Barnevogn' },
  { value: 'injury', label: 'Midlertidig skade, fx krykker', tag: 'Midlertidig skade' },
  { value: 'accessible-toilet', label: 'Jeg har brug for et handicaptoilet', tag: 'Handicaptoilet' },
]

export const entranceOptions: Option<Feature>[] = [
  { value: 'step-free-entrance', label: 'Trinfri indgang' },
  { value: 'entrance-ramp', label: 'Rampe ved indgangen' },
  { value: 'elevator', label: 'Elevator eller lift' },
]

export const facilityOptions: Option<Feature>[] = [
  { value: 'accessible-toilet', label: 'Handicaptoilet' },
  { value: 'accessible-parking', label: 'Handicapparkering' },
]

export const levelOptions: Option<AccessLevel>[] = [
  { value: 'success', label: 'Trinfri' },
  { value: 'warning', label: 'Få trin' },
  { value: 'error', label: 'Mange trin' },
]

/* Fjerner værdien, hvis den er valgt. Tilføjer den ellers. */
export function toggle<Value>(values: Value[], value: Value) {
  return values.includes(value) ? values.filter((item) => item !== value) : [...values, value]
}

/*
 * Et sted vises, når det passer til alle grupper:
 * - Behov: et handicaptoilet skal findes. De andre behov skjuler steder med mange trin,
 *   medmindre man selv har valgt niveauer under "Hele attraktionen".
 * - Indgang og faciliteter: stedet skal have alt det valgte. Ukendt tæller som nej.
 * - Niveauer: stedet skal have et af de valgte.
 */
export function matchesFilters({ access, features }: Attraction, { needs, features: wanted, levels }: Filters) {
  if (needs.includes('accessible-toilet') && !features.includes('accessible-toilet')) return false
  if (!wanted.every((feature) => features.includes(feature))) return false
  if (levels.length > 0) return levels.includes(access.level)
  const avoidsSteps = needs.some((need) => need !== 'accessible-toilet')
  return !(avoidsSteps && access.level === 'error')
}

/* Søger i navn og kategori. */
export function matchesQuery({ name, category }: Attraction, query: string) {
  const text = `${name} ${category}`.toLocaleLowerCase('da-DK')
  return text.includes(query.trim().toLocaleLowerCase('da-DK'))
}
