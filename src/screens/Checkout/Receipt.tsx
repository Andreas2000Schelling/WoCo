import { useEffect, useLayoutEffect, useRef } from 'react'
import discoverImage from '../../assets/cards/discover-large.png'
import hopImage from '../../assets/cards/hop-large.png'
import { BenefitList } from '../../components/BenefitList/BenefitList'
import { Button } from '../../components/Button/Button'
import { Icon } from '../../components/Icon/Icon'
import type { Product } from '../../components/ProductSwitch/ProductSwitch'
import { products } from '../../data/products'
import { routes } from '../../routes'
import styles from './Receipt.module.css'

const images: Record<Product, string> = { discover: discoverImage, hop: hopImage }

/* Konfettiens midtpunkter og drejning i prototypens koordinater. Hvert stykke er 10 × 10. */
const confetti: { x: number; y: number; turn: number; color: 'blue' | 'orange' | 'green' | 'red' }[] = [
  { x: 92, y: 71, turn: -10, color: 'blue' },
  { x: 320.8, y: 106.8, turn: 15, color: 'blue' },
  { x: 275.1, y: 61.1, turn: 15, color: 'blue' },
  { x: 151.1, y: 90.1, turn: -15, color: 'orange' },
  { x: 327.1, y: 127.1, turn: 0, color: 'orange' },
  { x: 332, y: 207, turn: 15, color: 'orange' },
  { x: 121.1, y: 65.1, turn: 0, color: 'green' },
  { x: 232, y: 72, turn: 15, color: 'green' },
  { x: 183.1, y: 102.1, turn: 15, color: 'green' },
  { x: 69.1, y: 147.1, turn: 30, color: 'green' },
  { x: 92.8, y: 97.8, turn: 30, color: 'red' },
  { x: 61.8, y: 198.8, turn: 30, color: 'red' },
  { x: 257.8, y: 67.8, turn: 30, color: 'red' },
  { x: 330.8, y: 166.8, turn: -15, color: 'red' },
]

type ReceiptProps = {
  product: Product
  /* Kaldes, når man går på opdagelse, så kortet viser det købte korts attraktioner. */
  onExplore: () => void
}

/* "Kvittering" fra prototypen. */
export function Receipt({ product, onExplore }: ReceiptProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { receiptTitle, receiptBenefits } = products[product]

  /* Ny skærm: start øverst, og flyt fokus til overskriften, så skærmlæsere hører, hvor man er. */
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    document.title = 'Kvittering – WoCo'
  }, [])

  return (
    <main className={styles.screen}>
      <div className={styles.hero} aria-hidden="true">
        <img src={images[product]} alt="" className={styles.card} />
        <svg viewBox="55 55 288 210" className={styles.confetti}>
          {confetti.map(({ x, y, turn, color }) => (
            <rect
              key={`${x}-${y}`}
              x={x - 5}
              y={y - 5}
              width={10}
              height={10}
              transform={`rotate(${turn} ${x} ${y})`}
              className={styles[color]}
            />
          ))}
        </svg>
      </div>
      <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
        Tillykke med dit <span className={styles.cardName}>{receiptTitle}</span>
      </h1>
      <BenefitList product={product} benefits={receiptBenefits} />
      <section className={styles.mail}>
        <Icon name="mail" className={styles.mailIcon} />
        <h2 className={styles.mailTitle}>Modtag bekræftelse på mail</h2>
        <p className={styles.mailText}>
          Du vil inden længe modtage en bekræftelsesmail. Du kan altid tilgå dit kort i appen, selv uden internet.
        </p>
      </section>
      <Button href={routes.map} onClick={onExplore} className={styles.explore}>
        Tid til at gå på opdagelse
      </Button>
    </main>
  )
}
