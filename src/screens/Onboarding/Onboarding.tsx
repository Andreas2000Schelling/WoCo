import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Button } from '../../components/Button/Button'
import { Link } from '../../components/Link/Link'
import { ProgressBar } from '../../components/ProgressBar/ProgressBar'
import { Selector } from '../../components/Selector/Selector'
import { needOptions, toggle, type Need } from '../../data/filters'
import styles from './Onboarding.module.css'

type OnboardingProps = {
  needs: Need[]
  /* Gemmer behovene og går videre. */
  onSubmit: (needs: Need[]) => void
  /* Skærmen efter onboarding. "Spring over" går dertil uden at ændre behovene. */
  nextHref: string
}

/* "01 Behov onboarding" fra prototypen. Valgene bliver til "Dine behov" i Filtre. */
export function Onboarding({ needs, onSubmit, nextHref }: OnboardingProps) {
  const [draft, setDraft] = useState(needs)
  const titleRef = useRef<HTMLHeadingElement>(null)

  /* Ny skærm: start øverst, og flyt fokus til overskriften, så skærmlæsere hører, hvor man er. */
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    document.title = 'Hvordan kommer du rundt? – WoCo'
  }, [])

  return (
    <main className={styles.screen}>
      {/* Der kommer flere trin. Indtil da står der fast 1/2. */}
      <ProgressBar label="1/2 trin" value={1} max={2} />
      <div className={styles.heading}>
        <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
          Hvordan kommer du rundt?
        </h1>
        <p className={styles.intro}>
          Så viser vi kun de steder, du kan komme ind. Du kan altid ændre det under filtre i søgefunktionen.
        </p>
      </div>
      <form
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault()
          onSubmit(draft)
        }}
      >
        <fieldset className={styles.options}>
          <legend className={styles.legend}>Vælg 1 eller flere</legend>
          {needOptions.map(({ value, label }) => (
            <Selector
              key={value}
              label={label}
              checked={draft.includes(value)}
              onChange={() => setDraft(toggle(draft, value))}
            />
          ))}
        </fieldset>
        <div className={styles.actions}>
          <Button type="submit">Vis steder der passer</Button>
          <Link href={nextHref} className={styles.skip}>
            Spring over
          </Link>
        </div>
      </form>
    </main>
  )
}
