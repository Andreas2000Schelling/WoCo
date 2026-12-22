import { useEffect, useState } from 'react'

const storageKey = 'woco-favorites'

/* Lageret kan være slået fra eller indeholde noget uventet. Så starter man uden favoritter. */
function readFavorites(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]')
    return Array.isArray(stored) ? stored.filter((id) => typeof id === 'string') : []
  } catch {
    return []
  }
}

/* Id'erne på de gemte attraktioner. De huskes i browseren og følges ad mellem åbne faner. */
export function useFavorites() {
  const [favorites, setFavorites] = useState(readFavorites)

  useEffect(() => {
    const update = (event: StorageEvent) => {
      /* key er null, når hele lageret ryddes. */
      if (event.key === storageKey || event.key === null) setFavorites(readFavorites())
    }
    window.addEventListener('storage', update)
    return () => window.removeEventListener('storage', update)
  }, [])

  const changeFavorite = (id: string, favorite: boolean) => {
    const others = favorites.filter((item) => item !== id)
    const next = favorite ? [...others, id] : others
    setFavorites(next)
    try {
      localStorage.setItem(storageKey, JSON.stringify(next))
    } catch {
      /* Uden lager gælder favoritterne, indtil siden lukkes. */
    }
  }

  return [favorites, changeFavorite] as const
}
