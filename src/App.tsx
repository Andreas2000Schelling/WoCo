import { useState } from 'react'
import type { Product } from './components/ProductSwitch/ProductSwitch'
import { routes, useRoute } from './routes'
import { AttractionList } from './screens/AttractionList/AttractionList'
import { NotBuilt } from './screens/NotBuilt/NotBuilt'

function App() {
  const route = useRoute()
  const [product, setProduct] = useState<Product>('discover')

  /* Listen er startskærm, indtil forsiden er bygget. */
  if (route === '' || route === routes.list) {
    return <AttractionList product={product} onProductChange={setProduct} />
  }
  return <NotBuilt />
}

export default App
