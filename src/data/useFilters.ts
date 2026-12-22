import { useState } from 'react'
import { needOptions, noFilters, type Filters, type Need } from './filters'
import { useStoredList } from './useStoredList'

const isNeed = (value: unknown): value is Need => needOptions.some((option) => option.value === value)

/* Behovene huskes i browseren, og de sendes ingen steder. De andre filtre gælder, indtil siden genindlæses. */
export function useFilters() {
  const [needs, saveNeeds] = useStoredList('woco-needs', isNeed)
  const [others, setOthers] = useState(noFilters)

  const setFilters = (next: Filters) => {
    saveNeeds(next.needs)
    setOthers(next)
  }

  return [{ ...others, needs }, setFilters] as const
}
