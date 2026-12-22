import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button } from '../../components/Button/Button'
import { Dialog } from '../../components/Dialog/Dialog'
import { Header } from '../../components/Header/Header'
import { IconButton } from '../../components/IconButton/IconButton'
import { Link } from '../../components/Link/Link'
import { MapPin } from '../../components/MapPin/MapPin'
import { Navigation } from '../../components/Navigation/Navigation'
import type { Product } from '../../components/ProductSwitch/ProductSwitch'
import { ViewSwitch } from '../../components/ViewSwitch/ViewSwitch'
import type { Attraction } from '../../data/attractions'
import { needTags, type Need } from '../../data/filters'
import { mainNavigation } from '../../data/navigation'
import { products } from '../../data/products'
import { navigate, routes } from '../../routes'
import { AttractionSheet } from './AttractionSheet'
import styles from './AttractionMap.module.css'
import { MapMarker } from './MapMarker'
import { revealPoint, useMap } from './useMap'

type AttractionMapProps = {
  product: Product
  onProductChange: (product: Product) => void
  /* Attraktionerne i kortet, der passer til søgning og filtre. */
  results: Attraction[]
  needs: Need[]
  favorites: string[]
  onFavoriteChange: (id: string, favorite: boolean) => void
  onSearch: () => void
  onResetFilters: () => void
}

/*
 * "02 kort med Discover kort" og "02 Kort med Hop kort" fra prototypen, med et rigtigt kort.
 * Listen er det tilgængelige alternativ til kortet.
 */
export default function AttractionMap({
  product,
  onProductChange,
  results,
  needs,
  favorites,
  onFavoriteChange,
  onSearch,
  onResetFilters,
}: AttractionMapProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { containerRef, map, failed } = useMap()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [position, setPosition] = useState<{ lat: number; lng: number } | null>(null)
  const [locationMessage, setLocationMessage] = useState('')

  /* Ny skærm: flyt fokus til overskriften, så skærmlæsere hører, hvor man er. */
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    document.title = 'Attraktioner på kort – WoCo'
  }, [])

  /* Når placeringen er fundet, flyttes kortet dertil. */
  useEffect(() => {
    if (map && position) map.flyTo({ center: position, zoom: Math.max(map.getZoom(), 15) })
  }, [map, position])

  /* Browseren spørger selv om lov. Placeringen bruges kun her på kortet og gemmes ikke. */
  function locate() {
    const fail = () =>
      setLocationMessage('Vi kan ikke finde din placering. Tjek, at din browser må bruge den.')
    if (!navigator.geolocation) return fail()
    setLocationMessage('Finder din placering …')
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setPosition({ lat: coords.latitude, lng: coords.longitude })
        setLocationMessage('')
      },
      fail,
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  const { title, subtitle, total } = products[product]
  const empty = results.length === 0
  const selected = results.find(({ id }) => id === selectedId)

  return (
    <div className={styles.screen}>
      <div className={styles.top}>
        <Header
          product={product}
          title={title}
          subtitle={subtitle}
          onSwitchProduct={() => onProductChange(product === 'discover' ? 'hop' : 'discover')}
          onSearch={onSearch}
        />
        <div className={styles.controls}>
          <ViewSwitch value="map" onChange={(view) => view === 'list' && navigate(routes.list)} />
        </div>
      </div>

      <main className={styles.main}>
        <h1 ref={titleRef} tabIndex={-1} className="visually-hidden">
          Attraktioner på kort
        </h1>
        <p role="status" className="visually-hidden">
          {`${results.length}/${total} attraktioner`}
        </p>
        <div ref={containerRef} className={styles.map} />
        {map &&
          !failed &&
          results.map((attraction) => {
            const { lat, lng } = attraction.coordinates
            return (
              <MapMarker key={attraction.id} map={map} lat={lat} lng={lng} anchor="bottom">
                <MapPin
                  name={attraction.name}
                  product={product}
                  imageSrc={attraction.imageSrc}
                  access={attraction.access}
                  aria-haspopup="dialog"
                  onClick={() => setSelectedId(attraction.id)}
                  onFocus={(event) => {
                    if (event.currentTarget.matches(':focus-visible')) revealPoint(map, [lng, lat])
                  }}
                />
              </MapMarker>
            )
          })}
        {map && !failed && position && (
          <MapMarker map={map} lat={position.lat} lng={position.lng} anchor="center">
            <span className={styles.position} role="img" aria-label="Din placering" />
          </MapMarker>
        )}

        {failed ? (
          <div className={styles.notice}>
            <h2 className={styles.noticeTitle}>Kortet kan ikke vises</h2>
            <p className={styles.noticeText}>Tjek din forbindelse, eller se attraktionerne på en liste.</p>
            <Link href={routes.list}>Se listen</Link>
          </div>
        ) : (
          empty && (
            <div className={styles.notice}>
              <h2 className={styles.noticeTitle}>Ingen attraktioner passer</h2>
              <p className={styles.noticeText}>
                Prøv en anden søgning, eller fjern et filter. Vi mangler oplysninger om nogle steder, så de vises ikke
                her.
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  onResetFilters()
                  /* Knappen forsvinder, så fokus flyttes til overskriften. */
                  titleRef.current?.focus()
                }}
              >
                Nulstil søgning og filtre
              </Button>
            </div>
          )
        )}
      </main>

      <div className={styles.bottom}>
        <p role="status" className={styles.locationMessage}>
          {locationMessage}
        </p>
        {/* Skjult, når en besked dækker kortet, så de ikke ligger oven i hinanden på små skærme. */}
        {!failed && !empty && (
          <IconButton label="Vis min placering" icon="current-location" onClick={locate} className={styles.locate} />
        )}
        <p className={styles.attribution}>
          © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> ©{' '}
          <a href="https://www.openmaptiles.org/">OpenMapTiles</a> <a href="https://openfreemap.org">OpenFreeMap</a>
        </p>
        <Navigation className={styles.navigation} {...mainNavigation(routes.map)} />
      </div>

      <Dialog
        open={selected !== undefined}
        onClose={() => setSelectedId(null)}
        title={selected?.name ?? ''}
        titleHidden
        flush
      >
        {selected && (
          <AttractionSheet
            attraction={selected}
            needs={needTags(selected, needs)}
            favorite={favorites.includes(selected.id)}
            onFavoriteChange={(favorite) => onFavoriteChange(selected.id, favorite)}
          />
        )}
      </Dialog>
    </div>
  )
}
