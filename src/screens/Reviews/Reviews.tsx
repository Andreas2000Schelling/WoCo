import { useEffect, useLayoutEffect, useRef } from 'react'
import { IconButton } from '../../components/IconButton/IconButton'
import { ReviewSummary } from '../../components/ReviewSummary/ReviewSummary'
import { Testimonial } from '../../components/Testimonial/Testimonial'
import type { Attraction } from '../../data/attractions'
import { goBack, routes } from '../../routes'
import styles from './Reviews.module.css'

/* Ikke tegnet i redesignet. Bygget efter listen med anmeldelser i 2024-prototypen med de nye komponenter. */
export function Reviews({ attraction }: { attraction: Attraction }) {
  const { id, name, reviews } = attraction
  const titleRef = useRef<HTMLHeadingElement>(null)

  /* Ny skærm: start øverst, og flyt fokus til overskriften, så skærmlæsere hører, hvor man er. */
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    document.title = `Anmeldelser af ${name} – WoCo`
  }, [name])

  return (
    <div className={styles.screen}>
      <div className={styles.actions}>
        <IconButton label="Tilbage" icon="chevron-left" onClick={() => goBack(routes.attraction(id))} />
      </div>
      <main className={styles.main}>
        <div className={styles.heading}>
          <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
            Anmeldelser
          </h1>
          <p className={styles.attraction}>{name}</p>
        </div>
        {reviews ? (
          <>
            <div className={styles.summary}>
              <ReviewSummary score={reviews.score} count={reviews.count} />
              {/* Prototypen har ikke tekst til alle de anmeldelser, den tæller. */}
              {reviews.items.length < reviews.count && (
                <p className={styles.text}>{`Viser ${reviews.items.length} af ${reviews.count}`}</p>
              )}
            </div>
            <ul className={styles.list}>
              {reviews.items.map((review) => (
                <li key={review.name} className={styles.item}>
                  <Testimonial {...review} fullText />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <p className={styles.text}>Anmeldelser mangler</p>
        )}
      </main>
    </div>
  )
}
