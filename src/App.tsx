import { useState } from 'react'
import { Dialog } from './components/Dialog/Dialog'
import type { Product } from './components/ProductSwitch/ProductSwitch'
import { attractions } from './data/attractions'
import { matchesFilters, matchesQuery, noFilters } from './data/filters'
import { routes, useRoute } from './routes'
import { AttractionDetail } from './screens/AttractionDetail/AttractionDetail'
import { AttractionList } from './screens/AttractionList/AttractionList'
import { FilterForm } from './screens/Filters/FilterForm'
import { NotBuilt } from './screens/NotBuilt/NotBuilt'
import { Search } from './screens/Search/Search'

type Overlay = 'search' | 'filters'

function App() {
  const route = useRoute()
  const [product, setProduct] = useState<Product>('discover')
  const [favorites, setFavorites] = useState<string[]>([])
  const [filters, setFilters] = useState(noFilters)
  const [query, setQuery] = useState('')
  const [overlay, setOverlay] = useState<Overlay | null>(null)

  /* Lukker kun den dialog, der beder om det, så Søgning kan lukke, mens Filtre åbner. */
  const close = (closing: Overlay) => setOverlay((current) => (current === closing ? null : current))

  /* Listen er startskærm, indtil forsiden er bygget. */
  if (route === '' || route === routes.list) {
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
        <AttractionList
          product={product}
          onProductChange={setProduct}
          results={results}
          onSearch={() => setOverlay('search')}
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
        favorite={favorites.includes(attraction.id)}
        onFavoriteChange={(favorite) =>
          setFavorites((ids) => (favorite ? [...ids, attraction.id] : ids.filter((id) => id !== attraction.id)))
        }
      />
    )
  }

  return <NotBuilt />
}

export default App
