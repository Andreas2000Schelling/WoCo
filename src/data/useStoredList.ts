import { useEffect, useState } from 'react'

/* Lageret kan være slået fra eller indeholde noget uventet. Så starter man med en tom liste. */
function readList<Value extends string>(key: string, isValue: (value: unknown) => value is Value): Value[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(key) ?? '[]')
    return Array.isArray(stored) ? stored.filter(isValue) : []
  } catch {
    return []
  }
}

/*
 * En liste, der huskes i browseren og følges ad mellem åbne faner.
 * isValue sorterer ukendte værdier fra. Den skal være defineret uden for komponenten.
 */
export function useStoredList<Value extends string>(key: string, isValue: (value: unknown) => value is Value) {
  const [list, setList] = useState(() => readList(key, isValue))

  useEffect(() => {
    const update = (event: StorageEvent) => {
      /* event.key er null, når hele lageret ryddes. */
      if (event.key === key || event.key === null) setList(readList(key, isValue))
    }
    window.addEventListener('storage', update)
    return () => window.removeEventListener('storage', update)
  }, [key, isValue])

  const saveList = (next: Value[]) => {
    setList(next)
    try {
      localStorage.setItem(key, JSON.stringify(next))
    } catch {
      /* Uden lager gælder listen, indtil siden lukkes. */
    }
  }

  return [list, saveList] as const
}
