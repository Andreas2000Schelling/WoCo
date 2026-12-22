import { AccessSummary } from '../../components/AccessSummary/AccessSummary'
import { Button } from '../../components/Button/Button'
import { IconButton } from '../../components/IconButton/IconButton'
import { Link } from '../../components/Link/Link'
import type { Attraction } from '../../data/attractions'
import { directionsUrl } from '../../data/directionsUrl'
import { routes } from '../../routes'
import styles from './AttractionSheet.module.css'

type AttractionSheetProps = {
  attraction: Attraction
  /* De valgte behov, stedet passer til. */
  needs: string[]
  favorite: boolean
  onFavoriteChange: (favorite: boolean) => void
}

/*
 * "Attraktion pop-up" fra prototypen. Ligger i en Dialog i bunden, som har navnet som skjult overskrift.
 * Det synlige navn er derfor skjult for skærmlæsere, så det ikke læses op to gange.
 */
export function AttractionSheet({ attraction, needs, favorite, onFavoriteChange }: AttractionSheetProps) {
  const { id, name, category, access, about, heroSrc } = attraction
  return (
    <div className={styles.sheet}>
      <img className={styles.image} src={heroSrc} alt="" />
      <div className={styles.intro}>
        <div className={styles.heading}>
          <p className={styles.category}>{category}</p>
          <p className={styles.name} aria-hidden="true">
            {name}
          </p>
        </div>
        <AccessSummary access={access} needs={needs} />
      </div>
      <div className={styles.about}>
        <p className={styles.text}>{about.text ?? 'Beskrivelse mangler'}</p>
        <Link href={routes.attraction(id)} iconEnd="chevron-right">
          Læs mere<span className="visually-hidden"> om {name}</span>
        </Link>
      </div>
      <div className={styles.actions}>
        <Button
          href={directionsUrl(attraction)}
          target="_blank"
          rel="noreferrer"
          iconEnd="direction"
          className={styles.directions}
        >
          Vis vej
          <span className="visually-hidden"> til {name} (åbner i ny fane)</span>
        </Button>
        <IconButton
          label={`Gem ${name} som favorit`}
          icon="heart"
          pressedIcon="heart-filled"
          aria-pressed={favorite}
          onClick={() => onFavoriteChange(!favorite)}
          className={styles.favorite}
        />
      </div>
    </div>
  )
}
