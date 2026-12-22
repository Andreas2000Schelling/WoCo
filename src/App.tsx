import { useState } from 'react'
import type { Product } from './components/ProductSwitch/ProductSwitch'
import { attractions } from './data/attractions'
import { routes, useRoute } from './routes'
import { AttractionDetail } from './screens/AttractionDetail/AttractionDetail'
import { AttractionList } from './screens/AttractionList/AttractionList'
import { NotBuilt } from './screens/NotBuilt/NotBuilt'

function App() {
  const route = useRoute()
  const [product, setProduct] = useState<Product>('discover')
  const [favorites, setFavorites] = useState<string[]>([])

  /* Listen er startskærm, indtil forsiden er bygget. */
  if (route === '' || route === routes.list) {
    return <AttractionList product={product} onProductChange={setProduct} />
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
