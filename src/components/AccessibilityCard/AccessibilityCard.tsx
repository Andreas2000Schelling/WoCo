import { useId, useState, type ReactNode } from 'react'
import type { AccessLevel } from '../AccessBadge/AccessBadge'
import { AccessSummary } from '../AccessSummary/AccessSummary'
import { Icon } from '../Icon/Icon'
import { IconButton } from '../IconButton/IconButton'
import styles from './AccessibilityCard.module.css'

export type AccessFeature = {
  level: AccessLevel
  name: string
  description: string
}

const featureIcon = { success: 'success', warning: 'warning', error: 'error' } as const

type AccessibilityCardProps = {
  title?: string
  access: { level: AccessLevel; label: string }
  needs?: string[]
  /* Uden detaljer (null) viser kortet en pladsholder, når det foldes ud. */
  details: { features: AccessFeature[]; source: string; lastChecked: string } | null
  headingLevel?: 2 | 3
  /* Anmeldelserne under tilgængeligheden (ReviewSummary, Testimonial og knap). */
  children?: ReactNode
  defaultExpanded?: boolean
  className?: string
}

/*
 * Accessibility card fra designsystemet: Close og Expanded.
 * Pilen er en knap med aria-expanded, der viser og skjuler detaljerne.
 */
export function AccessibilityCard({
  title = 'Tilgængelighed',
  access,
  needs,
  details,
  headingLevel = 2,
  children,
  defaultExpanded = false,
  className,
}: AccessibilityCardProps) {
  const titleId = useId()
  const detailsId = useId()
  const [expanded, setExpanded] = useState(defaultExpanded)
  const Heading = `h${headingLevel}` as const

  return (
    <section aria-labelledby={titleId} className={[styles.card, className].filter(Boolean).join(' ')}>
      <div className={styles.summary}>
        <div className={styles.header}>
          <Heading id={titleId} className={styles.title}>
            {title}
          </Heading>
          <AccessSummary access={access} needs={needs} />
        </div>
        <IconButton
          label={`Detaljer om ${title.toLowerCase()}`}
          icon={expanded ? 'chevron-up' : 'chevron-down'}
          aria-expanded={expanded}
          aria-controls={detailsId}
          onClick={() => setExpanded((value) => !value)}
        />
      </div>

      <div id={detailsId} hidden={!expanded} className={styles.details}>
        {details ? (
          <>
            <ul className={styles.features}>
              {details.features.map((feature) => (
                <li key={feature.name} className={styles.feature}>
                  <Icon name={featureIcon[feature.level]} className={styles.featureIcon} />
                  <div>
                    <p className={styles.featureName}>{feature.name}</p>
                    <p className={styles.featureText}>{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>
            <p className={styles.meta}>
              <span>{`Data: ${details.source}`}</span>
              <span>{`Sidst tjekket ${details.lastChecked}`}</span>
            </p>
          </>
        ) : (
          <p className={styles.featureText}>Detaljer om tilgængelighed mangler</p>
        )}
      </div>

      {children && <div className={styles.reviews}>{children}</div>}
    </section>
  )
}
