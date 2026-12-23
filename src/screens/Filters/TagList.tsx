import type { MouseEvent } from 'react'
import { Tag } from '../../components/Tag/Tag'
import styles from './TagList.module.css'

export type TagListItem = { key: string; label: string; selected: boolean; onClick: () => void }

type TagListProps = {
  items: TagListItem[]
  /* "Tilføj" til sidst i rækken, f.eks. for at åbne Filtre fra Søgning. */
  onAdd?: () => void
}

/* Rækken af mærker i Filtre og Søgning. Et tryk på et valgt mærke fjerner det. */
export function TagList({ items, onAdd }: TagListProps) {
  /* Forsvinder mærket, når der trykkes, flyttes fokus til naboen, så man ikke mister sin plads. */
  function handleClick(event: MouseEvent<HTMLButtonElement>, item: TagListItem) {
    const listItem = event.currentTarget.closest('li')
    const neighbour = listItem?.nextElementSibling ?? listItem?.previousElementSibling
    item.onClick()
    requestAnimationFrame(() => {
      if (!listItem?.isConnected) neighbour?.querySelector('button')?.focus()
    })
  }

  return (
    <ul className={styles.tags}>
      {items.map((item) => (
        <li key={item.key}>
          <Tag
            label={item.label}
            selected={item.selected}
            aria-label={`${item.selected ? 'Fjern' : 'Tilføj'} ${item.label}`}
            onClick={(event) => handleClick(event, item)}
          />
        </li>
      ))}
      {onAdd && (
        <li>
          <Tag label="Tilføj" aria-label="Tilføj filter" onClick={onAdd} />
        </li>
      )}
    </ul>
  )
}
