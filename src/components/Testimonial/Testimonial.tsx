import { useId, useLayoutEffect, useRef, useState } from 'react'
import { Icon } from '../Icon/Icon'
import { Stars } from './Stars'
import styles from './Testimonial.module.css'

export type TestimonialProps = {
  name: string
  rating: number
  role: string
  /* null, når datoen mangler. */
  date: string | null
  /* Maskinlæsbar dato til <time>, f.eks. "2026-12-01". */
  dateTime?: string
  text: string
  /* Viser hele teksten med det samme, uden "Læs mere". */
  fullText?: boolean
  className?: string
}

/*
 * Testimonial fra designsystemet: en anmeldelse. Lang tekst vises i tre linjer,
 * og "Læs mere" folder resten ud (knap med aria-expanded, fordi den ikke skifter side).
 */
export function Testimonial({ name, rating, role, date, dateTime, text, fullText = false, className }: TestimonialProps) {
  const textId = useId()
  const textRef = useRef<HTMLParagraphElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [overflows, setOverflows] = useState(false)

  useLayoutEffect(() => {
    const element = textRef.current
    if (element && !expanded) setOverflows(element.scrollHeight > element.clientHeight)
  }, [text, expanded])

  return (
    <article className={[styles.testimonial, className].filter(Boolean).join(' ')}>
      <header className={styles.header}>
        <div>
          <p className={styles.reviewer}>
            <span className={styles.name}>{name}</span>
            <Stars rating={rating} />
          </p>
          <p className={styles.role}>{role}</p>
        </div>
        {date && (
          <time className={styles.date} dateTime={dateTime}>
            {date}
          </time>
        )}
      </header>
      <p id={textId} ref={textRef} className={fullText || expanded ? styles.text : `${styles.text} ${styles.clamped}`}>
        {text}
      </p>
      {!fullText && (overflows || expanded) && (
        <button
          type="button"
          className={styles.more}
          aria-expanded={expanded}
          aria-controls={textId}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? 'Vis mindre' : 'Læs mere'}
          <Icon name={expanded ? 'chevron-up' : 'chevron-right'} />
        </button>
      )}
    </article>
  )
}
