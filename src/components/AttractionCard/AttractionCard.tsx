import { AccessBadge, type AccessLevel } from '../AccessBadge/AccessBadge'
import styles from './AttractionCard.module.css'

export type AttractionCardProps = {
  name: string
  href: string
  category: string
  distance: string
  imageSrc: string
  access: { level: AccessLevel; label: string }
  /* Overskriftsniveau afhænger af skærmen. På listen ligger kortene under en sektionsoverskrift. */
  headingLevel?: 2 | 3 | 4
  className?: string
}

/*
 * Attraction card fra designsystemet. Hele kortet kan trykkes, men der er kun ét link: navnet.
 * Linket strækkes over kortet med CSS, så skærmlæsere ikke møder flere links eller knapper i ét kort.
 * Mærket er statisk her (ikke klikbart).
 */
export function AttractionCard({
  name,
  href,
  category,
  distance,
  imageSrc,
  access,
  headingLevel = 3,
  className,
}: AttractionCardProps) {
  const Heading = `h${headingLevel}` as const
  return (
    <article className={[styles.card, className].filter(Boolean).join(' ')}>
      <img className={styles.image} src={imageSrc} alt="" width={88} height={88} loading="lazy" />
      <div className={styles.text}>
        <div className={styles.header}>
          <Heading className={styles.name}>
            <a href={href} className={styles.link}>
              {name}
            </a>
          </Heading>
          <p className={styles.meta}>
            <span className="visually-hidden">Afstand: </span>
            {distance}
          </p>
        </div>
        <p className={styles.category}>{category}</p>
        <AccessBadge level={access.level} label={access.label} />
      </div>
    </article>
  )
}
