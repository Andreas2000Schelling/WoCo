import { useId, useState } from 'react'
import { AccessBadge } from '../AccessBadge/AccessBadge'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './TextDropdown.module.css'

type TextDropdownProps = {
  label: string
  icon?: IconName
  /* Indholdet, der foldes ud: en liste i to kolonner eller en kort tekst. */
  rows: { name: string; value: string }[] | string
  disclaimer?: string | null
}

/* Text-Dropdown fra designsystemet: en overskrift, der folder en liste ud, med en valgfri disclaimer under. */
export function TextDropdown({ label, icon, rows, disclaimer }: TextDropdownProps) {
  const id = useId()
  const [expanded, setExpanded] = useState(false)
  return (
    <div>
      <button
        type="button"
        className={styles.header}
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setExpanded((value) => !value)}
      >
        {icon && <Icon name={icon} className={styles.icon} />}
        {label}
        <Icon name={expanded ? 'chevron-up' : 'chevron-down'} />
      </button>
      <div id={id} hidden={!expanded}>
        {typeof rows === 'string' ? (
          <p className={styles.content}>{rows}</p>
        ) : (
          <dl className={`${styles.content} ${styles.rows}`}>
            {rows.map(({ name, value }) => (
              <div key={name} className={styles.row}>
                <dt>{name}</dt>
                <dd className={styles.value}>{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {disclaimer && (
          <div className={styles.disclaimer}>
            <AccessBadge level="success" label={disclaimer} note />
          </div>
        )}
      </div>
    </div>
  )
}
