import styles from './NumberBadge.module.css'

type NumberBadgeProps = {
  value: number
  className?: string
}

/*
 * Number badges fra designsystemet (Status=Default, Type=Number).
 * Et tal alene siger ikke, hvad der tælles, så forklaringen til skærmlæsere skal stå på det, mærket sidder på.
 */
export function NumberBadge({ value, className }: NumberBadgeProps) {
  return (
    <span aria-hidden="true" className={[styles.badge, className].filter(Boolean).join(' ')}>
      {value}
    </span>
  )
}
