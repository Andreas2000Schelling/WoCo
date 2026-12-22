import { Marker, type Map, type PositionAnchor } from 'maplibre-gl'
import { useEffect, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import styles from './AttractionMap.module.css'

type MapMarkerProps = {
  map: Map
  lat: number
  lng: number
  anchor: PositionAnchor
  children: ReactNode
}

/* Placerer React-indhold på en koordinat. MapLibre flytter elementet, og React tegner indholdet. */
export function MapMarker({ map, lat, lng, anchor, children }: MapMarkerProps) {
  const [element] = useState(() => document.createElement('div'))

  useEffect(() => {
    element.classList.add(styles.marker)
    /* Sydlige pins ligger foran nordlige, så spidsen altid kan ses. */
    element.style.setProperty('--_order', String(Math.round((90 - lat) * 10000)))
    const marker = new Marker({ element, anchor }).setLngLat([lng, lat]).addTo(map)
    return () => {
      marker.remove()
    }
  }, [map, element, lat, lng, anchor])

  return createPortal(children, element)
}
