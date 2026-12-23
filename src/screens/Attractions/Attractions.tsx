import { lazy, Suspense, useEffect, useLayoutEffect, useRef } from 'react'
import { Button } from '../../components/Button/Button'
import { Header } from '../../components/Header/Header'
import { Navigation } from '../../components/Navigation/Navigation'
import { NumberBadge } from '../../components/NumberBadge/NumberBadge'
import type { Product } from '../../components/ProductSwitch/ProductSwitch'
import { ViewSwitch, type View } from '../../components/ViewSwitch/ViewSwitch'
import type { Attraction } from '../../data/attractions'
import type { Need } from '../../data/filters'
import { mainNavigation } from '../../data/navigation'
import { products } from '../../data/products'
import { navigate, routes } from '../../routes'
import { AttractionList } from '../AttractionList/AttractionList'
import styles from './Attractions.module.css'

/* Kortet hentes først, når det skal bruges, fordi MapLibre fylder meget. */
const AttractionMap = lazy(() => import('../AttractionMap/AttractionMap'))

const viewText: Record<View, { heading: string; documentTitle: string }> = {
  map: { heading: 'Attraktioner på kort', documentTitle: 'Attraktioner på kort – WoCo' },
  list: { heading: 'Attraktioner', documentTitle: 'Attraktioner – WoCo' },
}

type AttractionsProps = {
  view: View
  product: Product
  onProductChange: (product: Product) => void
  /* Attraktionerne i kortet, der passer til søgning og filtre, nærmeste først. */
  results: Attraction[]
  needs: Need[]
  favorites: string[]
  onFavoriteChange: (id: string, favorite: boolean) => void
  onSearch: () => void
  filterCount: number
  onFilter: () => void
  onResetFilters: () => void
}

/*
 * Kortet og listen er to visninger af de samme attraktioner. Toppen ligger her og bliver stående,
 * når visningen skifter, så skifteren ikke hopper, og cirklen i den kan glide.
 */
export function Attractions({
  view,
  product,
  onProductChange,
  results,
  needs,
  favorites,
  onFavoriteChange,
  onSearch,
  filterCount,
  onFilter,
  onResetFilters,
}: AttractionsProps) {
  const topRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { title, subtitle, total } = products[product]
  const { heading, documentTitle } = viewText[view]
  const count = `${results.length}/${total} attraktioner`

  /*
   * Ny skærm: flyt fokus til overskriften uden at rulle, så skærmlæsere hører, hvor man er.
   * Skifter man visning med skifteren, bliver fokus dér.
   */
  useLayoutEffect(() => {
    if (!topRef.current?.contains(document.activeElement)) titleRef.current?.focus({ preventScroll: true })
  }, [view])

  useEffect(() => {
    document.title = documentTitle
  }, [documentTitle])

  function resetFilters() {
    onResetFilters()
    /* Knappen forsvinder, så fokus flyttes til overskriften. */
    titleRef.current?.focus()
  }

  return (
    <div className={styles.screen} data-view={view}>
      <div ref={topRef} className={styles.top}>
        <Header
          product={product}
          title={title}
          subtitle={subtitle}
          onSwitchProduct={() => onProductChange(product === 'discover' ? 'hop' : 'discover')}
          onSearch={onSearch}
        />
        <div className={styles.controls}>
          <ViewSwitch value={view} onChange={(next) => navigate(next === 'map' ? routes.map : routes.list)} />
          <Button
            variant="outline"
            iconEnd="filter"
            className={styles.filterButton}
            aria-label={filterCount > 0 ? `Filtre, ${filterCount} valgt` : undefined}
            aria-haspopup="dialog"
            onClick={onFilter}
          >
            Filtre
            {filterCount > 0 && <NumberBadge value={filterCount} className={styles.filterCount} />}
          </Button>
        </div>
        {/* role="status": antallet læses op, når kortet skiftes. */}
        <div className={view === 'list' ? styles.meta : 'visually-hidden'}>
          <p role="status" className={styles.count}>
            {count}
          </p>
          {/* Inaktiv, indtil det er besluttet, hvad listen kan sorteres efter. */}
          {view === 'list' && <p className={styles.sort}>Nærmeste først</p>}
        </div>
      </div>

      <main className={styles.main}>
        <h1 ref={titleRef} tabIndex={-1} className="visually-hidden">
          {heading}
        </h1>
        {view === 'map' ? (
          <Suspense
            fallback={
              <div className={styles.loading}>
                <p role="status" className={styles.loadingText}>
                  Henter kortet …
                </p>
                <Navigation {...mainNavigation(routes.map)} />
              </div>
            }
          >
            <AttractionMap
              product={product}
              results={results}
              needs={needs}
              favorites={favorites}
              onFavoriteChange={onFavoriteChange}
              onResetFilters={resetFilters}
            />
          </Suspense>
        ) : (
          <AttractionList results={results} needs={needs} onResetFilters={resetFilters} />
        )}
      </main>
    </div>
  )
}
