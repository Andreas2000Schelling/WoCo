import { SearchBar } from '../../components/SearchBar/SearchBar'
import {
  entranceOptions,
  facilityOptions,
  levelOptions,
  needOptions,
  toggle,
  type Filters,
} from '../../data/filters'
import { TagList } from '../Filters/TagList'
import styles from './Search.module.css'

type SearchProps = {
  query: string
  onQueryChange: (query: string) => void
  filters: Filters
  onFiltersChange: (filters: Filters) => void
  resultCount: number
  onAddFilter: () => void
  /* Enter i søgefeltet: luk, og vis listen. */
  onSubmit: () => void
}

/* "Search overlay" fra prototypen. Ligger i en Dialog i toppen. Listen bagved opdateres, mens man skriver. */
export function Search({
  query,
  onQueryChange,
  filters,
  onFiltersChange,
  resultCount,
  onAddFilter,
  onSubmit,
}: SearchProps) {
  const active = [
    ...needOptions
      .filter(({ value }) => filters.needs.includes(value))
      .map(({ value, tag }) => ({
        key: `need-${value}`,
        label: tag,
        onClick: () => onFiltersChange({ ...filters, needs: toggle(filters.needs, value) }),
      })),
    ...[...entranceOptions, ...facilityOptions]
      .filter(({ value }) => filters.features.includes(value))
      .map(({ value, label }) => ({
        key: value,
        label,
        onClick: () => onFiltersChange({ ...filters, features: toggle(filters.features, value) }),
      })),
    ...levelOptions
      .filter(({ value }) => filters.levels.includes(value))
      .map(({ value, label }) => ({
        key: value,
        label,
        onClick: () => onFiltersChange({ ...filters, levels: toggle(filters.levels, value) }),
      })),
  ].map((item) => ({ ...item, selected: true }))

  return (
    <>
      <SearchBar
        className={styles.searchBar}
        label="Søg efter attraktioner"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        onSearch={onSubmit}
        data-autofocus
      />
      {/* Listen er inaktiv bag dialogen, så antallet læses op herfra. */}
      <p role="status" className="visually-hidden">
        {resultCount === 1 ? '1 attraktion passer' : `${resultCount} attraktioner passer`}
      </p>
      <section aria-labelledby="active-filters" className={styles.filters}>
        <h3 id="active-filters" className={styles.heading}>
          Aktive filtre
        </h3>
        <TagList items={active} onAdd={onAddFilter} />
      </section>
    </>
  )
}
