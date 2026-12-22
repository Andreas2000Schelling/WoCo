import { useEffect, useLayoutEffect, useRef } from 'react'
import { Button } from '../../components/Button/Button'
import { IconButton } from '../../components/IconButton/IconButton'
import { Link } from '../../components/Link/Link'
import { ProductOption } from '../../components/ProductOption/ProductOption'
import type { Product } from '../../components/ProductSwitch/ProductSwitch'
import { productOffers } from '../../data/products'
import { goBack, routes } from '../../routes'
import styles from './ChooseCard.module.css'

type ChooseCardProps = {
  /* Kaldes, når man vil se attraktionerne i et kort, så listen viser det rigtige. */
  onShowAttractions: (product: Product) => void
}

/* "Vælg kort" fra prototypen. Købsflowet er ikke med i v1, så KØB er uden handling (se CLAUDE.md). */
export function ChooseCard({ onShowAttractions }: ChooseCardProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)

  /* Ny skærm: start øverst, og flyt fokus til overskriften, så skærmlæsere hører, hvor man er. */
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    document.title = 'Vælg et kort – WoCo'
  }, [])

  return (
    <main className={styles.screen}>
      <div className={styles.heading}>
        <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
          Vælg et kort
        </h1>
        <p className={styles.eyebrow}>KØB ET CPH KORT</p>
      </div>
      <IconButton label="Luk" icon="close" onClick={() => goBack()} className={styles.close} />
      <div className={styles.options}>
        {productOffers.map(({ product, name, ...offer }) => (
          <ProductOption
            key={product}
            product={product}
            name={name}
            {...offer}
            link={
              <Link href={routes.list} size="small" iconEnd="chevron-right" onClick={() => onShowAttractions(product)}>
                Se attraktioner inkluderet i dette kort
                <span className="visually-hidden"> ({name})</span>
              </Link>
            }
            action={
              <Button size="small" iconEnd="cart" aria-disabled="true" className={styles.buy}>
                KØB<span className="visually-hidden"> {name}</span>
              </Button>
            }
          />
        ))}
      </div>
    </main>
  )
}
