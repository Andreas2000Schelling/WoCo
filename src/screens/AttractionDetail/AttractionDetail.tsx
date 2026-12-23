import { useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import discoverImage from '../../assets/cards/discover.png'
import hopImage from '../../assets/cards/hop.png'
import { AccessibilityCard } from '../../components/AccessibilityCard/AccessibilityCard'
import { ActionBar } from '../../components/ActionBar/ActionBar'
import { Button } from '../../components/Button/Button'
import { Icon, type IconName } from '../../components/Icon/Icon'
import { IconButton } from '../../components/IconButton/IconButton'
import type { Product } from '../../components/ProductSwitch/ProductSwitch'
import { ReviewSummary } from '../../components/ReviewSummary/ReviewSummary'
import { Testimonial } from '../../components/Testimonial/Testimonial'
import type { Attraction, OpeningHours as Hours } from '../../data/attractions'
import { directionsUrl } from '../../data/directionsUrl'
import { formatDistance } from '../../data/formatDistance'
import { goBack, routes } from '../../routes'
import styles from './AttractionDetail.module.css'

/* Rækkefølgen og billederne under "Inkluderet i:". */
const cards: { product: Product; name: string; image: string }[] = [
  { product: 'hop', name: 'Hop kort', image: hopImage },
  { product: 'discover', name: 'Discover kort', image: discoverImage },
]

/* Linket til anmeldelserne, som man lander ved igen, når man går tilbage. */
const reviewsLinkId = 'alle-anmeldelser'

/*
 * Linkets plads på skærmen gemmes i browserens historik, lige før man går til anmeldelserne.
 * Så gælder den kun, når man går tilbage, og ikke når attraktionen åbnes på ny.
 */
function saveReviewsPosition() {
  const link = document.getElementById(reviewsLinkId)
  if (link) window.history.replaceState({ reviewsLinkTop: link.getBoundingClientRect().top }, '')
}

function savedReviewsPosition(): number | null {
  const top: unknown = window.history.state?.reviewsLinkTop
  return typeof top === 'number' ? top : null
}

function restoreReviewsPosition(top: number) {
  const link = document.getElementById(reviewsLinkId)
  if (!link) return
  window.scrollTo(0, window.scrollY + link.getBoundingClientRect().top - top)
  link.focus({ preventScroll: true })
}

type AttractionDetailProps = {
  attraction: Attraction
  /* De valgte behov, stedet passer til. */
  needs: string[]
  favorite: boolean
  onFavoriteChange: (favorite: boolean) => void
}

/* "04 Attraktion" og "05 Attraktion" fra prototypen. */
export function AttractionDetail({ attraction, needs, favorite, onFavoriteChange }: AttractionDetailProps) {
  const { name, category, address, website, food, about, reviews } = attraction
  const titleRef = useRef<HTMLHeadingElement>(null)

  /* Tilbage fra anmeldelserne: land ved linket igen. Ellers en ny skærm: start øverst, og flyt fokus til overskriften, så skærmlæsere hører, hvor man er. */
  useLayoutEffect(() => {
    const top = savedReviewsPosition()
    if (top !== null) {
      /* Venter, til "Læs mere" er på plads i anmeldelsen, fordi knappen flytter linket. Det sker, før siden tegnes. */
      const frame = requestAnimationFrame(() => restoreReviewsPosition(top))
      return () => cancelAnimationFrame(frame)
    }
    window.scrollTo(0, 0)
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    document.title = `${name} – WoCo`
  }, [name])

  return (
    <div className={styles.screen}>
      <div className={styles.actions}>
        <IconButton label="Tilbage" icon="chevron-left" onClick={() => goBack()} />
        <IconButton
          label={`Gem ${name} som favorit`}
          icon="heart"
          pressedIcon="heart-filled"
          aria-pressed={favorite}
          onClick={() => onFavoriteChange(!favorite)}
        />
      </div>
      <img className={styles.hero} src={attraction.heroSrc} alt="" />

      <main className={styles.main}>
        <div className={styles.body}>
          <div className={styles.intro}>
            <div className={styles.heading}>
              <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
                {name}
              </h1>
              <p className={styles.category}>{category}</p>
            </div>
            <ul className={styles.info}>
              <OpeningHours hours={attraction.openingHours} />
              <InfoRow icon="location" label="Adresse">
                {address ?? 'Adresse mangler'}
              </InfoRow>
              <InfoRow icon="link" label="Hjemmeside">
                {website ? (
                  <a href={`https://${website}`} target="_blank" rel="noreferrer" className={styles.website}>
                    {website.split('/')[0]}
                    <span className="visually-hidden"> (åbner i ny fane)</span>
                  </a>
                ) : (
                  'Hjemmeside mangler'
                )}
              </InfoRow>
              <InfoRow icon="food" label="Mad og drikke">
                {food ?? 'Oplysninger om mad og drikke mangler'}
              </InfoRow>
            </ul>
          </div>

          <AccessibilityCard access={attraction.access} needs={needs} details={attraction.accessDetails}>
            {reviews ? (
              <>
                <ReviewSummary score={reviews.score} count={reviews.count} />
                <Testimonial {...reviews.items[0]} />
                <Button
                  id={reviewsLinkId}
                  href={routes.reviews(attraction.id)}
                  variant="outline"
                  onClick={saveReviewsPosition}
                >
                  Se alle anmeldelser
                </Button>
              </>
            ) : (
              <p className={styles.text}>Anmeldelser mangler</p>
            )}
          </AccessibilityCard>

          <section className={styles.about}>
            <h2 className={styles.aboutTitle}>{about.title}</h2>
            <p className={styles.text}>{about.text ?? 'Beskrivelse mangler'}</p>
          </section>
        </div>

        <div className={styles.included}>
          <p className={styles.includedLabel}>Inkluderet i:</p>
          <ul className={styles.cards}>
            {cards
              .filter(({ product }) => attraction.products.includes(product))
              .map((card) => (
                <li key={card.product}>
                  <img className={styles.card} src={card.image} alt={card.name} />
                </li>
              ))}
          </ul>
        </div>
      </main>

      <ActionBar className={styles.actionBar} label="Afstand" value={formatDistance(attraction.distance)}>
        <Button href={directionsUrl(attraction)} target="_blank" rel="noreferrer" iconEnd="bend-arrow">
          Vis vej
          <span className="visually-hidden"> til {name} (åbner i ny fane)</span>
        </Button>
      </ActionBar>
    </div>
  )
}

function InfoRow({ icon, label, children }: { icon: IconName; label: string; children: ReactNode }) {
  return (
    <li className={styles.row}>
      <Icon name={icon} className={styles.rowIcon} />
      <span>
        <span className="visually-hidden">{label}: </span>
        {children}
      </span>
    </li>
  )
}

/* Åbningstiderne foldes ud under rækken. */
function OpeningHours({ hours }: { hours: Hours | null }) {
  const id = useId()
  const [expanded, setExpanded] = useState(false)
  return (
    <li>
      <button
        type="button"
        className={`${styles.row} ${styles.hoursButton}`}
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded((value) => !value)}
      >
        <Icon name="clock" className={styles.rowIcon} />
        Åbningstider
        <Icon name={expanded ? 'chevron-up' : 'chevron-down'} />
      </button>
      <div id={id} hidden={!expanded} className={styles.hours}>
        {hours ? (
          <dl className={styles.week}>
            {hours.map(({ day, hours: time }) => (
              <div key={day} className={styles.day}>
                <dt>{day}</dt>
                <dd className={styles.time}>{time}</dd>
              </div>
            ))}
          </dl>
        ) : (
          'Åbningstider mangler'
        )}
      </div>
    </li>
  )
}
