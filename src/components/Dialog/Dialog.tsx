import { useEffect, useId, useRef, type ReactNode } from 'react'
import { IconButton } from '../IconButton/IconButton'
import styles from './Dialog.module.css'

export type DialogPlacement = 'top' | 'bottom' | 'full'

type DialogProps = {
  open: boolean
  onClose: () => void
  /* Dialogens navn. Vises som overskrift, med mindre titleHidden er sat. */
  title: string
  titleHidden?: boolean
  placement?: DialogPlacement
  /* Uden luft om indholdet, f.eks. når et billede går helt ud til kanten. */
  flush?: boolean
  children: ReactNode
  className?: string
}

/*
 * Overlays fra prototypen (Søgning øverst, pop-up i bunden, Filtre i fuld højde).
 * Bygget på <dialog> med showModal(): fokus holdes i dialogen, baggrunden er inaktiv,
 * Esc lukker, og fokus vender tilbage til knappen, der åbnede den.
 * Et felt med data-autofocus får fokus, når dialogen åbner. Ellers er det lukkeknappen.
 * Der er altid en synlig lukkeknap. Klik uden for dialogen lukker den også.
 */
export function Dialog({
  open,
  onClose,
  title,
  titleHidden = false,
  placement = 'bottom',
  flush = false,
  children,
  className,
}: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus()
    }
    if (!open && dialog.open) dialog.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      className={[styles.dialog, styles[placement], className].filter(Boolean).join(' ')}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className={[styles.content, flush && styles.flush].filter(Boolean).join(' ')}>
        <div className={styles.titleRow}>
          <h2 id={titleId} className={titleHidden ? 'visually-hidden' : styles.title}>
            {title}
          </h2>
          <IconButton label="Luk" icon="close" className={styles.close} onClick={onClose} />
        </div>
        {children}
      </div>
    </dialog>
  )
}
