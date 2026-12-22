import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import styles from './PhoneFrame.module.css'

/* Under 600 px i bredden eller højden fylder appen selv skærmen, også når der er zoomet meget ind. */
const largeScreen = window.matchMedia('(min-width: 600px) and (min-height: 600px)')

/* Appen inde i telefonen har dette i adressen, så den ikke selv tegner en telefon. */
const insideParam = 'telefon'
const insidePhone = new URLSearchParams(window.location.search).has(insideParam)
if (insidePhone) document.documentElement.classList.add(styles.inside)

function subscribe(onChange: () => void) {
  largeScreen.addEventListener('change', onChange)
  return () => largeScreen.removeEventListener('change', onChange)
}

/* Viser appen i en telefon på store skærme. På en rigtig telefon vises appen uden ramme. */
export function PhoneFrame({ children }: { children: ReactNode }) {
  const large = useSyncExternalStore(subscribe, () => largeScreen.matches)
  return large && !insidePhone ? <Phone /> : children
}

/* Appen ligger i en iframe, så skærmhøjde, dialoger og faste bjælker følger telefonen og ikke vinduet. */
function Phone() {
  const stageRef = useRef<HTMLDivElement>(null)
  const phoneRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<HTMLIFrameElement>(null)
  const [src] = useState(() => `${window.location.pathname}?${insideParam}${window.location.hash}`)

  /* Gør telefonen mindre, hvis vinduet er for lavt til den. */
  useEffect(() => {
    const stage = stageRef.current
    const phone = phoneRef.current
    if (!stage || !phone) return
    const observer = new ResizeObserver(([{ contentRect }]) => {
      phone.style.scale = String(Math.min(1, contentRect.height / phone.offsetHeight))
    })
    observer.observe(stage)
    return () => observer.disconnect()
  }, [])

  /* Holder adressen i browseren på samme skærm som appen, så genindlæsning og delte links passer. */
  function followRoute() {
    const app = frameRef.current?.contentWindow
    app?.addEventListener('hashchange', () => {
      window.history.replaceState(null, '', app.location.hash)
    })
  }

  return (
    <div ref={stageRef} className={styles.stage}>
      <div ref={phoneRef} className={styles.phone}>
        <iframe
          ref={frameRef}
          src={src}
          title="WoCo-appen"
          allow="geolocation"
          className={styles.screen}
          onLoad={followRoute}
        />
      </div>
    </div>
  )
}
