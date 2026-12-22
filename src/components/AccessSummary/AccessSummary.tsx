import { AccessBadge, type AccessLevel } from '../AccessBadge/AccessBadge'
import styles from './AccessSummary.module.css'

type AccessSummaryProps = {
  access: { level: AccessLevel; label: string }
  /* De af brugerens valgte behov, som stedet passer til, f.eks. "Kørestol". */
  needs?: string[]
}

/* Tilgængelighedsmærket og brugerens behov på én række. Behovene er statiske mærker, ikke knapper som Tag. */
export function AccessSummary({ access, needs = [] }: AccessSummaryProps) {
  return (
    <div className={styles.summary}>
      <AccessBadge level={access.level} label={access.label} />
      {needs.length > 0 && (
        <ul className={styles.needs} aria-label="Passer til dine behov">
          {needs.map((need) => (
            <li key={need} className={styles.need}>
              {need}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
