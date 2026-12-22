import { useEffect, useLayoutEffect, useRef } from 'react'
import heroImage from '../../assets/home/hero.jpg'
import starsImage from '../../assets/home/trustpilot-stars.svg'
import { Button } from '../../components/Button/Button'
import { Link } from '../../components/Link/Link'
import { routes } from '../../routes'
import styles from './FrontPage.module.css'

/* "Forside" fra prototypen. Tallene fra Trustpilot er prototypens demoindhold. */
export function FrontPage() {
  const titleRef = useRef<HTMLHeadingElement>(null)

  /* Ny skærm: start øverst, og flyt fokus til overskriften, så skærmlæsere hører, hvor man er. */
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    document.title = 'WoCo – Copenhagen Card'
  }, [])

  return (
    <main className={styles.screen}>
      <img className={styles.image} src={heroImage} alt="" />
      <div className={styles.content}>
        <div className={styles.heading}>
          <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
            Til dig der gerne vil have den fulde oplevelse
          </h1>
          <p className={styles.eyebrow}>COPENHAGEN CARD</p>
        </div>
        <div className={styles.buttons}>
          <Button href={routes.chooseCard} iconEnd="cart">
            Køb et CPH Card
          </Button>
          {/* Prototypen viser ikke, hvor den fører hen, så den er uden handling indtil videre. */}
          <Button variant="transparent" aria-disabled="true" className={styles.voucher}>
            Har du en voucher?
          </Button>
        </div>
        <Link href={routes.onboarding} className={styles.guide}>
          Udforsk byguiden
        </Link>
      </div>
      <div className={styles.rating}>
        <img src={starsImage} alt="" width={137} height={26} />
        <p className={styles.score}>
          <span className="visually-hidden">Bedømmelse på Trustpilot: </span>
          4,7
          <span className="visually-hidden"> ud af 5</span>
        </p>
        <p className={styles.count}>45.667 anmeldelser</p>
      </div>
    </main>
  )
}
