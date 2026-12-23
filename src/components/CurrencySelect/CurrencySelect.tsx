import { useId, useState, type KeyboardEvent } from 'react'
import dk from '../../assets/flags/dk.svg'
import eu from '../../assets/flags/eu.svg'
import gb from '../../assets/flags/gb.svg'
import us from '../../assets/flags/us.svg'
import { currencies, type Currency } from '../../data/products'
import { Icon } from '../Icon/Icon'
import styles from './CurrencySelect.module.css'

const flags: Record<Currency, string> = { DKK: dk, EUR: eu, GBP: gb, USD: us }

type CurrencySelectProps = {
  /* id på den synlige tekst, der navngiver feltet, f.eks. "Valuta". */
  labelId: string
  value: Currency
  onChange: (currency: Currency) => void
  className?: string
}

/*
 * Country dropdown fra designsystemet. Den valgte valuta står i toppen, og listen viser de andre.
 * Fokus bliver på knappen, og piletasterne flytter markeringen i listen (combobox uden tekstfelt).
 */
export function CurrencySelect({ labelId, value, onChange, className }: CurrencySelectProps) {
  const id = useId()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const others = currencies.filter((currency) => currency !== value)
  const optionId = (index: number) => `${id}-${others[index]}`

  function show() {
    setActive(0)
    setOpen(true)
  }

  function choose(currency: Currency) {
    onChange(currency)
    setOpen(false)
  }

  function handleKey(event: KeyboardEvent) {
    const { key } = event
    if (!open) {
      if (key === 'ArrowDown' || key === 'ArrowUp') {
        event.preventDefault()
        show()
      }
      return
    }
    const next: Record<string, number> = {
      ArrowDown: Math.min(active + 1, others.length - 1),
      ArrowUp: Math.max(active - 1, 0),
      Home: 0,
      End: others.length - 1,
    }
    if (key in next) {
      event.preventDefault()
      setActive(next[key])
    } else if (key === 'Enter' || key === ' ') {
      event.preventDefault()
      choose(others[active])
    } else if (key === 'Escape') {
      event.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div className={[styles.select, open && styles.open, className].filter(Boolean).join(' ')}>
      <button
        type="button"
        role="combobox"
        aria-labelledby={`${labelId} ${id}-value`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-activedescendant={open ? optionId(active) : undefined}
        className={styles.button}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={handleKey}
        onBlur={() => setOpen(false)}
      >
        <img src={flags[value]} alt="" className={styles.flag} />
        <span id={`${id}-value`} className={styles.value}>
          {value}
        </span>
        <Icon name="chevron-down" className={styles.chevron} />
      </button>
      <ul id={`${id}-list`} role="listbox" aria-labelledby={labelId} hidden={!open} className={styles.list}>
        {others.map((currency, index) => (
          <li
            key={currency}
            id={optionId(index)}
            role="option"
            aria-selected={false}
            data-active={index === active}
            className={styles.option}
            /* Holder fokus på knappen, så listen ikke lukker, før valget er registreret. */
            onPointerDown={(event) => event.preventDefault()}
            onMouseDown={(event) => event.preventDefault()}
            onPointerEnter={() => setActive(index)}
            onClick={() => choose(currency)}
          >
            <img src={flags[currency]} alt="" className={styles.flag} />
            {currency}
          </li>
        ))}
      </ul>
    </div>
  )
}
