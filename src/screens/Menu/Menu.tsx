import { useEffect, useLayoutEffect, useRef } from 'react'
import { AccessBadge, type AccessLevel } from '../../components/AccessBadge/AccessBadge'
import { Icon } from '../../components/Icon/Icon'
import { Navigation } from '../../components/Navigation/Navigation'
import { levelOptions, needOptions, type Need } from '../../data/filters'
import { mainNavigation } from '../../data/navigation'
import { routes } from '../../routes'
import styles from './Menu.module.css'

const levelTexts: Record<AccessLevel, string> = {
  success: 'Ingen trin ved indgangen',
  warning: 'Nogle få trin',
  error: 'Svært at besøge med kørestol',
}

/* Ikke tegnet i Figma. Bygget af listens stil og tokens. */
export function Menu({ needs }: { needs: Need[] }) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const needText = needOptions
    .filter(({ value }) => needs.includes(value))
    .map(({ tag }) => tag)
    .join(', ')

  const links = [
    { title: 'Dine behov', text: needText || 'Ingen valgt', href: routes.onboarding },
    { title: 'Køb et CPH Card', text: 'Discover eller Hop', href: routes.chooseCard },
    { title: 'Til forsiden', href: routes.home },
  ]

  /* Ny skærm: start øverst, og flyt fokus til overskriften, så skærmlæsere hører, hvor man er. */
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    document.title = 'Menu – WoCo'
  }, [])

  return (
    <div className={styles.screen}>
      <main className={styles.main}>
        <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
          Menu
        </h1>
        <ul className={styles.links}>
          {links.map(({ title, text, href }) => (
            <li key={href} className={styles.item}>
              <a href={href} className={styles.link}>
                <span className={styles.linkText}>
                  <span className={styles.linkTitle}>{title}</span>
                  {text && <span className={styles.text}>{text}</span>}
                </span>
                <Icon name="chevron-right" />
              </a>
            </li>
          ))}
        </ul>
        <section className={styles.levels}>
          <h2 className={styles.levelsTitle}>Hvad betyder mærkerne?</h2>
          <ul className={styles.levelList}>
            {levelOptions.map(({ value, label }) => (
              <li key={value} className={styles.level}>
                <AccessBadge level={value} label={label} />
                <p className={styles.text}>{levelTexts[value]}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <Navigation className={styles.navigation} {...mainNavigation(routes.menu)} />
    </div>
  )
}
