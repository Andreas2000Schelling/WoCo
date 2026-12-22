import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AttractionCard } from '../../components/AttractionCard/AttractionCard'
import { Button } from '../../components/Button/Button'
import { IconButton } from '../../components/IconButton/IconButton'
import { Navigation } from '../../components/Navigation/Navigation'
import { attractions } from '../../data/attractions'
import { needTags, type Need } from '../../data/filters'
import { formatDistance } from '../../data/formatDistance'
import { mainNavigation } from '../../data/navigation'
import { routes } from '../../routes'
import { useSavedScroll } from '../useSavedScroll'
import styles from './Favorites.module.css'

type FavoritesProps = {
  favorites: string[]
  onFavoriteChange: (id: string, favorite: boolean) => void
  /* De valgte behov vises som mærker, men skjuler ikke noget: et gemt sted må ikke forsvinde. */
  needs: Need[]
}

/* Ikke tegnet i Figma. Bygget af listens komponenter og tokens. */
export function Favorites({ favorites, onFavoriteChange, needs }: FavoritesProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  /* Steder, der fjernes her, bliver stående med tomt hjerte, til man forlader skærmen, så man kan fortryde. */
  const [initial] = useState(favorites)
  const items = attractions
    .filter(({ id }) => initial.includes(id) || favorites.includes(id))
    .sort((a, b) => a.distance - b.distance)
  const count = items.filter(({ id }) => favorites.includes(id)).length

  useSavedScroll('favorites')
  /* Ny skærm: flyt fokus til overskriften uden at rulle, så skærmlæsere hører, hvor man er. */
  useLayoutEffect(() => {
    titleRef.current?.focus({ preventScroll: true })
  }, [])
  useEffect(() => {
    document.title = 'Favoritter – WoCo'
  }, [])

  return (
    <div className={styles.screen}>
      <main className={styles.main}>
        <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
          Favoritter
        </h1>
        {items.length === 0 ? (
          <div className={styles.empty}>
            <p className={styles.emptyText}>
              Du har ingen favoritter endnu. Tryk på hjertet på en attraktion for at gemme den her.
            </p>
            <Button href={routes.list}>Se attraktioner</Button>
          </div>
        ) : (
          <>
            {/* role="status": antallet læses op, når et sted fjernes eller gemmes igen. */}
            <p role="status" className={styles.count}>
              {count === 1 ? '1 gemt attraktion' : `${count} gemte attraktioner`}
            </p>
            <ul className={styles.list}>
              {items.map((attraction) => {
                const favorite = favorites.includes(attraction.id)
                return (
                  <li key={attraction.id}>
                    <AttractionCard
                      name={attraction.name}
                      href={routes.attraction(attraction.id)}
                      category={attraction.category}
                      distance={formatDistance(attraction.distance)}
                      imageSrc={attraction.imageSrc}
                      access={attraction.access}
                      needs={needTags(attraction, needs)}
                      headingLevel={2}
                      action={
                        <IconButton
                          label={`Gem ${attraction.name} som favorit`}
                          icon="heart"
                          pressedIcon="heart-filled"
                          aria-pressed={favorite}
                          onClick={() => onFavoriteChange(attraction.id, !favorite)}
                        />
                      }
                    />
                  </li>
                )
              })}
            </ul>
          </>
        )}
      </main>

      <Navigation className={styles.navigation} {...mainNavigation(routes.favorites)} />
    </div>
  )
}
