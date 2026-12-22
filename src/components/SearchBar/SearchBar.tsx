import { useId, type FormEvent, type InputHTMLAttributes } from 'react'
import { Icon } from '../Icon/Icon'
import styles from './SearchBar.module.css'

export type SearchBarProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  /* Feltets navn. Skjult visuelt, men læst op. Placeholder er ikke et navn. */
  label: string
  onSearch?: (event: FormEvent<HTMLFormElement>) => void
  className?: string
}

/* Search bar fra designsystemet: et søgefelt i en <form role="search">, så Enter søger. */
export function SearchBar({ label, onSearch, className, placeholder = label, ...inputProps }: SearchBarProps) {
  const id = useId()
  return (
    <form
      role="search"
      className={[styles.searchBar, className].filter(Boolean).join(' ')}
      onSubmit={(event) => {
        event.preventDefault()
        onSearch?.(event)
      }}
    >
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <input id={id} type="search" className={styles.input} placeholder={placeholder} {...inputProps} />
      <Icon name="search" className={styles.icon} />
    </form>
  )
}
