import { useId } from 'react'
import { Icon } from '../Icon/Icon'
import styles from './ViewSwitch.module.css'

export type View = 'map' | 'list'

type ViewSwitchProps = {
  value: View
  onChange: (view: View) => void
  label?: string
  className?: string
}

/*
 * Switch label (Type=Map) fra designsystemet: skifter mellem kort og liste.
 * Det er to valg, ikke tænd/sluk, så den er bygget som to radioknapper i en gruppe.
 */
export function ViewSwitch({ value, onChange, label = 'Visning:', className }: ViewSwitchProps) {
  const id = useId()
  const name = `${id}-view`
  const options: { view: View; text: string; icon: 'map' | 'list' }[] = [
    { view: 'map', text: 'Kort', icon: 'map' },
    { view: 'list', text: 'Liste', icon: 'list' },
  ]

  return (
    <div role="radiogroup" aria-labelledby={id} className={[styles.switchLabel, className].filter(Boolean).join(' ')}>
      <span id={id} className={styles.label}>
        {label}
      </span>
      <div className={styles.track} data-view={value}>
        <span className={styles.knob} aria-hidden="true" />
        {options.map((option) => (
          <label key={option.view} className={styles.option}>
            <input
              type="radio"
              name={name}
              value={option.view}
              checked={value === option.view}
              onChange={() => onChange(option.view)}
              className="visually-hidden"
            />
            <Icon name={option.icon} />
            <span className="visually-hidden">{option.text}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
