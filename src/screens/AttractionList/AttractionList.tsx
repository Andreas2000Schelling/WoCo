import { useEffect, useLayoutEffect } from 'react'
import { AttractionCard } from '../../components/AttractionCard/AttractionCard'
import { Header } from '../../components/Header/Header'
import { Navigation } from '../../components/Navigation/Navigation'
import type { Product } from '../../components/ProductSwitch/ProductSwitch'
import { ViewSwitch } from '../../components/ViewSwitch/ViewSwitch'
import { attractions, type AttractionGroup } from '../../data/attractions'
import { formatDistance } from '../../data/formatDistance'
import { products } from '../../data/products'
import { navigate, routes } from '../../routes'
import styles from './AttractionList.module.css'

const groups: AttractionGroup[] = ['Familie og sjov', 'Kunst og kultur']

/* Listens rulleposition, så man lander samme sted, når man går tilbage fra en attraktion. */
let savedScroll = 0

function useSavedScroll() {
  useLayoutEffect(() => {
    window.scrollTo(0, savedScroll)
    const save = () => {
      savedScroll = window.scrollY
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [])
}

type AttractionListProps = {
  product: Product
  onProductChange: (product: Product) => void
}

/* "02 Kort discover listeform" og "02 Kort hop listeform" fra prototypen. Toppen og navigationen bliver stående, når listen ruller. */
export function AttractionList({ product, onProductChange }: AttractionListProps) {
  useSavedScroll()
  useEffect(() => {
    document.title = 'Attraktioner – WoCo'
  }, [])

  const { title, subtitle, total } = products[product]
  const results = attractions
    .filter((attraction) => attraction.products.includes(product))
    .sort((a, b) => a.distance - b.distance)

  return (
    <div className={styles.screen}>
      <div className={styles.top}>
        <Header
          product={product}
          title={title}
          subtitle={subtitle}
          onSwitchProduct={() => onProductChange(product === 'discover' ? 'hop' : 'discover')}
          onSearch={() => navigate(routes.search)}
        />
        <div className={styles.controls}>
          <ViewSwitch value="list" onChange={(view) => view === 'map' && navigate(routes.map)} />
        </div>
        <div className={styles.meta}>
          {/* role="status": antallet læses op, når kortet skiftes. */}
          <p role="status" className={styles.count}>
            {`${results.length}/${total} attraktioner`}
          </p>
          {/* Inaktiv, indtil det er besluttet, hvad listen kan sorteres efter. */}
          <p className={styles.sort}>Nærmeste først</p>
        </div>
      </div>

      <main className={styles.results}>
        <h1 className="visually-hidden">Attraktioner</h1>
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
                    />
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </main>

      <Navigation
        className={styles.navigation}
        items={[
          { label: 'Attraktioner', icon: 'attractions', href: routes.list, current: true },
          { label: 'Favoritter', icon: 'heart', href: routes.favorites },
          { label: 'Menu', icon: 'burger-menu', href: routes.menu },
        ]}
        card={{ label: 'DIT KORT', href: routes.chooseCard, active: true }}
      />
    </div>
  )
}
