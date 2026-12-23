import { useEffect, useState } from 'react'
import { Dialog } from './components/Dialog/Dialog'
import type { Product } from './components/ProductSwitch/ProductSwitch'
import { attractions } from './data/attractions'
import { countFilters, matchesFilters, matchesQuery, needTags, noFilters } from './data/filters'
import { detailsComplete, lineItems, newOrder, type Order } from './data/order'
import { useFavorites } from './data/useFavorites'
import { useFilters } from './data/useFilters'
import { navigate, replaceRoute, routes, useRoute } from './routes'
import { AttractionDetail } from './screens/AttractionDetail/AttractionDetail'
import { Attractions } from './screens/Attractions/Attractions'
import { ChooseCard } from './screens/ChooseCard/ChooseCard'
import { Details } from './screens/Checkout/Details'
import { Duration } from './screens/Checkout/Duration'
import { Payment } from './screens/Checkout/Payment'
import { Receipt } from './screens/Checkout/Receipt'
import { Travellers } from './screens/Checkout/Travellers'
import { Favorites } from './screens/Favorites/Favorites'
import { FilterForm } from './screens/Filters/FilterForm'
import { FrontPage } from './screens/FrontPage/FrontPage'
import { Menu } from './screens/Menu/Menu'
import { Onboarding } from './screens/Onboarding/Onboarding'
import { Reviews } from './screens/Reviews/Reviews'
import { Search } from './screens/Search/Search'

type Overlay = 'search' | 'filters'

function findMissingStep(order: Order | null, purchased: Product | null, route: string) {
  if (!route.startsWith(routes.checkout)) return null
  if (route === routes.receipt) return purchased ? null : routes.chooseCard
  if (!order) return routes.chooseCard
  const afterTravellers = route === routes.details || route === routes.payment
  if (afterTravellers && lineItems(order).length === 0) return routes.travellers
  if (route === routes.payment && !detailsComplete(order)) return routes.details
  return null
}

function App() {
  const route = useRoute()
  const [product, setProduct] = useState<Product>('discover')
  const [favorites, changeFavorite] = useFavorites()
  const [filters, setFilters] = useFilters()
  const [query, setQuery] = useState('')
  /* Ordren indeholder navn og email, så den bliver kun i hukommelsen og gemmes aldrig i browseren. */
  const [order, setOrder] = useState<Order | null>(null)
  /* Det kort, der senest er købt, til kvitteringen. */
  const [purchased, setPurchased] = useState<Product | null>(null)
  const [overlay, setOverlay] = useState<Overlay | null>(null)

  /* Mangler noget til trinnet, f.eks. efter genindlæsning, fører adressen til det trin, hvor det udfyldes. */
  const missingStep = findMissingStep(order, purchased, route)
  useEffect(() => {
    if (missingStep) replaceRoute(missingStep)
  }, [missingStep])

  /* Lukker kun den dialog, der beder om det, så Søgning kan lukke, mens Filtre åbner. */
  const close = (closing: Overlay) => setOverlay((current) => (current === closing ? null : current))

  if (route === '' || route === routes.home) return <FrontPage />

  if (missingStep && order) return null

  if (order) {
    if (route === routes.duration) return <Duration order={order} onChange={setOrder} />
    if (route === routes.travellers) return <Travellers order={order} onChange={setOrder} />
    if (route === routes.details) return <Details order={order} onChange={setOrder} />
    if (route === routes.payment) {
      return (
        <Payment
          order={order}
          onChange={setOrder}
          onPay={() => {
            /* Adressen skifter først, så betalingstrinnet ikke når at mangle sin ordre. */
            replaceRoute(routes.receipt)
            setPurchased(order.product)
            setOrder(null)
          }}
        />
      )
    }
  }

  if (route === routes.receipt && purchased) {
    return <Receipt product={purchased} onExplore={() => setProduct(purchased)} />
  }

  if (route === routes.chooseCard || missingStep) {
    return (
      <ChooseCard
        onShowAttractions={setProduct}
        onBuy={(chosen) => {
          /* Vælger man det samme kort igen, fortsætter man på sin ordre. */
          if (order?.product !== chosen) setOrder(newOrder(chosen))
          navigate(routes.duration)
        }}
      />
    )
  }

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
