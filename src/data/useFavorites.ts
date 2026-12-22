import { useStoredList } from './useStoredList'

const isId = (value: unknown): value is string => typeof value === 'string'

/* Id'erne på de gemte attraktioner. */
export function useFavorites() {
  const [favorites, saveFavorites] = useStoredList('woco-favorites', isId)

  const changeFavorite = (id: string, favorite: boolean) => {
    const others = favorites.filter((item) => item !== id)
    saveFavorites(favorite ? [...others, id] : others)
  }

  return [favorites, changeFavorite] as const
}
