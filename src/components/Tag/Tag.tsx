import type { ButtonHTMLAttributes } from 'react'
import { Icon } from '../Icon/Icon'
import styles from './Tag.module.css'

export type TagProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  label: string
  /* Valgt tag viser et kryds (fjern), ikke-valgt viser et plus (tilføj). */
  selected?: boolean
}

/*
 * Tag er en knap med en handling: et valgt filter fjernes, "Tilføj" åbner filtrene.
 * Giv et navn, der siger handlingen og indeholder den synlige tekst, f.eks. aria-label="Fjern Kørestol".
 */
export function Tag({ label, selected = false, type = 'button', className, ...rest }: TagProps) {
  const classes = [styles.tag, selected && styles.selected, className].filter(Boolean).join(' ')
  return (
    <button type={type} className={classes} {...rest}>
      <span>{label}</span>
      <Icon name={selected ? 'close' : 'plus'} className={styles.icon} />
    </button>
  )
}
