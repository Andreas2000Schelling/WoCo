import type { ReactNode } from 'react'
import type { AccessLevel } from '../AccessBadge/AccessBadge'
import { AccessSummary } from '../AccessSummary/AccessSummary'
import styles from './AttractionCard.module.css'

export type AttractionCardProps = {
  name: string
  href: string
  category: string
  distance: string
  imageSrc: string
  access: { level: AccessLevel; label: string }
  needs?: string[]
  /* Overskriftsniveau afhænger af skærmen. På listen ligger kortene under en sektionsoverskrift. */
  headingLevel?: 2 | 3 | 4
  /* En knap nederst til højre, f.eks. hjertet på Favoritter. Den ligger oven på kortets link. */
  action?: ReactNode
  className?: string
}

/*
 * Attraction card fra designsystemet. Hele kortet kan trykkes, men der er kun ét link: navnet.
 * Linket strækkes over kortet med CSS, så skærmlæsere ikke møder flere links eller knapper i ét kort.
 * Mærkerne er statiske her (ikke klikbare).
 */
export function AttractionCard({
  name,
  href,
  category,
  distance,
  imageSrc,
  access,
  needs,
  headingLevel = 3,
  action,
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
        <div className={styles.details}>
          <div className={styles.facts}>
            <p className={styles.category}>{category}</p>
            <AccessSummary access={access} needs={needs} />
          </div>
          {action && <div className={styles.action}>{action}</div>}
        </div>
      </div>
    </article>
  )
}
