import { IconButton } from '../IconButton/IconButton'
import styles from './Stepper.module.css'

type StepperProps = {
  /* Det, der tælles, f.eks. "Voksen". Læses op sammen med antallet. */
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  className?: string
}

/*
 * Minus, antal og plus fra "Hvem skal med?".
 * Ved grænsen bruges aria-disabled i stedet for disabled, så man ikke mister fokus på knappen.
 */
export function Stepper({ label, value, onChange, min = 0, max = Infinity, className }: StepperProps) {
  const atMin = value <= min
  const atMax = value >= max
  return (
    <div role="group" aria-label={label} className={[styles.stepper, className].filter(Boolean).join(' ')}>
      <IconButton
        label={`Færre: ${label}`}
        icon="minus"
        aria-disabled={atMin}
        className={styles.button}
        onClick={() => !atMin && onChange(value - 1)}
      />
      <span className={styles.value} aria-live="polite">
        {value}
        <span className="visually-hidden"> {label}</span>
      </span>
      <IconButton
        label={`Flere: ${label}`}
        icon="plus"
        aria-disabled={atMax}
        className={styles.button}
        onClick={() => !atMax && onChange(value + 1)}
      />
    </div>
  )
}
