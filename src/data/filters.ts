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

/* Antallet af valgte filtre: de samme, som Søgning viser under "Aktive filtre". */
export function countFilters({ needs, features, levels }: Filters) {
  return needs.length + features.length + levels.length
}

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
 * Et handicaptoilet skal findes på stedet. Kørestol passer kun til trinfrie steder.
 * De andre behov passer til alle steder undtagen dem med mange trin.
 */
function meetsNeed({ access, features }: Attraction, need: Need) {
  if (need === 'accessible-toilet') return features.includes('accessible-toilet')
  if (need === 'wheelchair') return access.level === 'success'
  return access.level !== 'error'
}

/* Mærkerne på en attraktion: de valgte behov, som stedet passer til. */
export function needTags(attraction: Attraction, needs: Need[]) {
  return needOptions
    .filter(({ value }) => needs.includes(value) && meetsNeed(attraction, value))
    .map(({ tag }) => tag)
}

/*
 * Et sted vises, når det passer til alle grupper:
 * - Behov: stedet skal passe til alle de valgte.
 * - Indgang og faciliteter: stedet skal have alt det valgte. Ukendt tæller som nej.
 * - Niveauer: stedet skal have et af de valgte.
 */
export function matchesFilters(attraction: Attraction, { needs, features, levels }: Filters) {
  return (
    needs.every((need) => meetsNeed(attraction, need)) &&
    features.every((feature) => attraction.features.includes(feature)) &&
    (levels.length === 0 || levels.includes(attraction.access.level))
  )
}

/* Søger i navn, fuldt navn og kategori. */
export function matchesQuery({ name, fullName = '', category }: Attraction, query: string) {
  const text = `${name} ${fullName} ${category}`.toLocaleLowerCase('da-DK')
  return text.includes(query.trim().toLocaleLowerCase('da-DK'))
}
