import { Button } from '../../components/Button/Button'
import { AttractionCard } from '../../components/AttractionCard/AttractionCard'
import { Navigation } from '../../components/Navigation/Navigation'
import type { Attraction, AttractionGroup } from '../../data/attractions'
import { needTags, type Need } from '../../data/filters'
import { formatDistance } from '../../data/formatDistance'
import { mainNavigation } from '../../data/navigation'
import { routes } from '../../routes'
import { useSavedScroll } from '../useSavedScroll'
import styles from './AttractionList.module.css'

const groups: AttractionGroup[] = ['Familie og sjov', 'Kunst og kultur']

type AttractionListProps = {
  /* Attraktionerne i kortet, der passer til søgning og filtre, nærmeste først. */
  results: Attraction[]
  /* De valgte behov, som vises på kortene. */
  needs: Need[]
  onResetFilters: () => void
}

/* "02 Kort discover listeform" og "02 Kort hop listeform" fra prototypen. Toppen og overskriften ligger i Attractions. */
export function AttractionList({ results, needs, onResetFilters }: AttractionListProps) {
  useSavedScroll('list')

  return (
    <>
      <div className={styles.results}>
        {results.length === 0 && (
          <div className={styles.empty}>
            <h2 className={styles.groupTitle}>Ingen attraktioner passer</h2>
            <p className={styles.emptyText}>
              Prøv en anden søgning, eller fjern et filter. Vi mangler oplysninger om nogle steder, så de vises ikke her.
            </p>
            <Button variant="outline" onClick={onResetFilters}>
              Nulstil søgning og filtre
            </Button>
          </div>
        )}
        {groups.map((group) => {
          const items = results.filter((attraction) => attraction.group === group)
          if (items.length === 0) return null
          return (
            <section key={group} className={styles.group}>
              <h2 className={styles.groupTitle}>{group}</h2>
              <ul className={styles.list}>
                {items.map((attraction) => (
                  <li key={attraction.id}>
                    <AttractionCard
                      name={attraction.name}
                      href={routes.attraction(attraction.id)}
                      category={attraction.category}
                      distance={formatDistance(attraction.distance)}
                      imageSrc={attraction.imageSrc}
                      access={attraction.access}
                      needs={needTags(attraction, needs)}
                    />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <Navigation className={styles.navigation} {...mainNavigation(routes.list)} />
    </>
  )
}
