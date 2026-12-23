import { useId, useLayoutEffect, useRef } from 'react'
import styles from './DurationPicker.module.css'

type DurationPickerProps = {
  label: string
  options: number[]
  value: number
  onChange: (value: number) => void
  className?: string
}

/*
 * "Antal timer" fra prototypen: det valgte tal er stort og ligger i midten.
 * Det er radioknapper i en række, der kan stryges. Piletaster virker derfor af sig selv.
 * Er der højst tre valg (Hop), er der plads til dem alle. Så står rækken stille i midten, og kun størrelsen skifter.
 */
export function DurationPicker({ label, options, value, onChange, className }: DurationPickerProps) {
  const id = useId()
  const rowRef = useRef<HTMLDivElement>(null)
  /* Sandt, mens brugeren selv stryger. Ellers er det koden, der flytter rækken, og så må valget ikke følge med. */
  const swiping = useRef(false)
  const placed = useRef(false)
  const selected = options.indexOf(value)

  const cellWidth = () => rowRef.current?.querySelector('label')?.offsetWidth ?? 0

  useLayoutEffect(() => {
    if (!swiping.current) {
      const smooth = placed.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
      rowRef.current?.scrollTo({ left: selected * cellWidth(), behavior: smooth ? 'smooth' : 'instant' })
    }
    placed.current = true
  }, [selected])

  function startSwipe() {
    swiping.current = true
  }

  function followSwipe() {
    const row = rowRef.current
    if (!row || !swiping.current) return
    const index = Math.round(row.scrollLeft / cellWidth())
    const option = options[Math.min(options.length - 1, Math.max(0, index))]
    if (option !== value) onChange(option)
  }

  return (
    <div role="radiogroup" aria-labelledby={id} className={[styles.picker, className].filter(Boolean).join(' ')}>
      <span id={id} className={styles.label}>
        {label}
      </span>
      <div
        ref={rowRef}
        className={styles.row}
        data-centered={options.length <= 3}
        onTouchMove={startSwipe}
        onWheel={startSwipe}
        onScroll={followSwipe}
      >
        {options.map((option, index) => (
          <label key={option} className={styles.option} data-distance={Math.min(2, Math.abs(index - selected))}>
            <input
              type="radio"
              name={id}
              value={option}
              checked={option === value}
              onChange={() => {
                swiping.current = false
                onChange(option)
              }}
              className="visually-hidden"
            />
            <span className={styles.number}>{option}</span>
          </label>
        ))}
      </div>
    </div>
  )
}
