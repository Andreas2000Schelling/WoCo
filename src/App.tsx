import { useState } from 'react'
import { Dialog } from './components/Dialog/Dialog'
import type { Product } from './components/ProductSwitch/ProductSwitch'
import { attractions } from './data/attractions'
import { countFilters, matchesFilters, matchesQuery, needTags, noFilters } from './data/filters'
import { useFavorites } from './data/useFavorites'
import { useFilters } from './data/useFilters'
import { navigate, routes, useRoute } from './routes'
import { AttractionDetail } from './screens/AttractionDetail/AttractionDetail'
import { Attractions } from './screens/Attractions/Attractions'
import { ChooseCard } from './screens/ChooseCard/ChooseCard'
import { Favorites } from './screens/Favorites/Favorites'
import { FilterForm } from './screens/Filters/FilterForm'
import { FrontPage } from './screens/FrontPage/FrontPage'
import { Menu } from './screens/Menu/Menu'
import { Onboarding } from './screens/Onboarding/Onboarding'
import { Reviews } from './screens/Reviews/Reviews'
import { Search } from './screens/Search/Search'

type Overlay = 'search' | 'filters'

function App() {
  const route = useRoute()
  const [product, setProduct] = useState<Product>('discover')
  const [favorites, changeFavorite] = useFavorites()
  const [filters, setFilters] = useFilters()
  const [query, setQuery] = useState('')
  const [overlay, setOverlay] = useState<Overlay | null>(null)

  /* Lukker kun den dialog, der beder om det, så Søgning kan lukke, mens Filtre åbner. */
  const close = (closing: Overlay) => setOverlay((current) => (current === closing ? null : current))

  if (route === '' || route === routes.home) return <FrontPage />

  if (route === routes.chooseCard) return <ChooseCard onShowAttractions={setProduct} />

  if (route === routes.favorites) {
    return <Favorites favorites={favorites} onFavoriteChange={changeFavorite} needs={filters.needs} />
  }

  if (route === routes.menu) return <Menu needs={filters.needs} />

  if (route === routes.onboarding) {
    return (
      <Onboarding
        needs={filters.needs}
        onSubmit={(needs) => {
          setFilters({ ...filters, needs })
          navigate(routes.map)
        }}
        nextHref={routes.map}
      />
    )
  }

  if (route === routes.list || route === routes.map) {
    const results = attractions
      .filter(
        (attraction) =>
          attraction.products.includes(product) &&
          matchesFilters(attraction, filters) &&
          matchesQuery(attraction, query),
      )
      .sort((a, b) => a.distance - b.distance)

    return (
      <>
        <Attractions
          view={route === routes.map ? 'map' : 'list'}
          product={product}
          onProductChange={setProduct}
          results={results}
          needs={filters.needs}
          favorites={favorites}
          onFavoriteChange={changeFavorite}
          onSearch={() => setOverlay('search')}
          filterCount={countFilters(filters)}
          onFilter={() => setOverlay('filters')}
          onResetFilters={() => {
            setFilters(noFilters)
            setQuery('')
          }}
        />
        <Dialog
          open={overlay === 'search'}
          onClose={() => close('search')}
          title="Søgning"
          titleHidden
          placement="top"
        >
          {overlay === 'search' && (
            <Search
              query={query}
              onQueryChange={setQuery}
              filters={filters}
              onFiltersChange={setFilters}
              resultCount={results.length}
              onAddFilter={() => setOverlay('filters')}
              onSubmit={() => close('search')}
            />
          )}
        </Dialog>
        <Dialog open={overlay === 'filters'} onClose={() => close('filters')} title="Filtre" placement="full">
          {overlay === 'filters' && (
            <FilterForm
              filters={filters}
              onApply={(next) => {
                setFilters(next)
                close('filters')
              }}
            />
          )}
        </Dialog>
      </>
    )
  }

  const attraction = attractions.find(({ id }) => route === routes.attraction(id))
  if (attraction) {
    return (
      <AttractionDetail
        key={attraction.id}
        attraction={attraction}
        needs={needTags(attraction, filters.needs)}
        favorite={favorites.includes(attraction.id)}
        onFavoriteChange={(favorite) => changeFavorite(attraction.id, favorite)}
      />
    )
  }

  const reviewed = attractions.find(({ id }) => route === routes.reviews(id))
  if (reviewed) return <Reviews key={reviewed.id} attraction={reviewed} />

  /* Ukendte adresser viser forsiden. */
  return <FrontPage />
}

export default App
