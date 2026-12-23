import { useId, useState, type InputHTMLAttributes } from 'react'
import { Icon, type IconName } from '../Icon/Icon'
import styles from './Field.module.css'

export type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'placeholder'> & {
  /* Ligger i feltet, når det er tomt, og flytter op på kanten, når man skriver. */
  label: string
  /* Vises under feltet, når man trykker på spørgsmålstegnet. */
  help?: string
  error?: string
  /* Vises kun, mens feltet er tomt og ikke i brug, som i Figma. */
  iconStart?: IconName
}

/* Field fra designsystemet (Default, Clicked, Filled, Error og Disabled). */
export function Field({ label, help, error, iconStart, className, ...inputProps }: FieldProps) {
  const id = useId()
  const [helpOpen, setHelpOpen] = useState(false)
  const helpId = `${id}-help`
  const errorId = `${id}-error`
  const describedBy = [error && errorId, help && helpOpen && helpId].filter(Boolean).join(' ') || undefined

  return (
    <div className={className}>
      <div className={[styles.field, error && styles.invalid].filter(Boolean).join(' ')}>
        {/* Et mellemrum som placeholder, så :placeholder-shown fortæller, om feltet er tomt. */}
        <input
          id={id}
          className={styles.input}
          placeholder=" "
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          {...inputProps}
        />
        <label htmlFor={id} className={styles.label}>
          {iconStart && <Icon name={iconStart} className={styles.icon} />}
          {label}
        </label>
        {help && (
          <button
            type="button"
            className={styles.help}
            aria-label={`Hjælp til ${label}`}
            aria-expanded={helpOpen}
            aria-controls={helpId}
            onClick={() => setHelpOpen(!helpOpen)}
          >
            <Icon name="tooltip" />
          </button>
        )}
      </div>
      {/* Området findes altid, så en ny fejl bliver læst op. */}
      <div aria-live="polite">
        {error && (
          <p id={errorId} className={`${styles.message} ${styles.error}`}>
            {error}
          </p>
        )}
      </div>
      {help && (
        <p id={helpId} hidden={!helpOpen} className={styles.message}>
          {help}
        </p>
      )}
    </div>
  )
}
