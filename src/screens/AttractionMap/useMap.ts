import { LngLatBounds, Map, setWorkerUrl, type CameraOptions, type StyleSpecification } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?worker&url'
import 'maplibre-gl/dist/maplibre-gl.css'
import { useEffect, useRef, useState } from 'react'
import { attractions } from '../../data/attractions'

setWorkerUrl(workerUrl)

/* Kortbilleder fra OpenFreeMap (OpenStreetMap-data). Positron er den lyse, dæmpede stil, der ligner prototypen. */
const styleUrl = 'https://tiles.openfreemap.org/styles/positron'

/* Plads til toppen, en hel pin og navigationen. */
const overlaySpace = { top: 250, bottom: 190, left: 48, right: 48 }

/* Kortets udsnit, så man lander samme sted, når man går tilbage fra en attraktion. */
let savedCamera: CameraOptions | null = null

/* Stilen viser engelske navne først. Vi vil have danske. */
function withDanishNames(style: StyleSpecification): StyleSpecification {
  return JSON.parse(JSON.stringify(style).replaceAll('"name_en"', '"name:da"'))
}

function initialCamera(container: HTMLElement) {
  if (savedCamera) return savedCamera
  const bounds = new LngLatBounds()
  attractions.forEach(({ coordinates }) => bounds.extend([coordinates.lng, coordinates.lat]))
  /* På meget lave skærme er der ikke plads til at holde alt fri af toppen og navigationen. */
  const roomy = container.clientHeight > overlaySpace.top + overlaySpace.bottom + 100
  return { bounds, fitBoundsOptions: { padding: roomy ? overlaySpace : 0 } }
}

/*
 * Opretter kortet i containeren. ready er sand, når det første kortbillede er hentet,
 * og failed, hvis kortet ikke kan tegnes eller hentes.
 */
export function useMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<Map | null>(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let created: Map
    try {
      created = new Map({
        container,
        ...initialCamera(container),
        attributionControl: false,
        dragRotate: false,
        pitchWithRotate: false,
        touchPitch: false,
        locale: { 'Map.Title': 'Kort over attraktioner. Flyt med piletasterne, zoom med plus og minus.' },
      })
    } catch {
      /* Browseren kan ikke tegne kortet (WebGL mangler). */
      queueMicrotask(() => setFailed(true))
      return
    }
    created.touchZoomRotate.disableRotation()
    created.keyboard.disableRotation()

    /* Fejl efter stilen er hentet, er enkelte kortbilleder. Dem prøver MapLibre selv igen. */
    let styleLoaded = false
    created.on('style.load', () => {
      styleLoaded = true
      setFailed(false)
    })
    created.on('error', () => {
      if (!styleLoaded) setFailed(true)
    })
    created.on('sourcedata', (event) => {
      if (event.tile) setReady(true)
    })
    created.on('moveend', () => {
      savedCamera = { center: created.getCenter(), zoom: created.getZoom() }
    })
    created.setStyle(styleUrl, { transformStyle: (_previous, next) => withDanishNames(next) })
    /* Kortet findes først, når containeren er på siden, så det må sættes i effekten. */
    // oxlint-disable-next-line react/set-state-in-effect
    setMap(created)

    return () => {
      created.remove()
      setMap(null)
      setReady(false)
    }
  }, [])

  return { containerRef, map, ready, failed }
}

/* Flytter kortet, hvis punktet ligger uden for det område, toppen og navigationen ikke dækker. */
export function revealPoint(map: Map, [lng, lat]: [number, number]) {
  const { x, y } = map.project([lng, lat])
  const { clientWidth, clientHeight } = map.getContainer()
  const visible =
    x > overlaySpace.left &&
    x < clientWidth - overlaySpace.right &&
    y > overlaySpace.top &&
    y < clientHeight - overlaySpace.bottom
  if (!visible) map.easeTo({ center: [lng, lat] })
}
