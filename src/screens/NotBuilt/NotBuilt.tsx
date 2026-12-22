import { Link } from '../../components/Link/Link'
import { routes } from '../../routes'
import styles from './NotBuilt.module.css'

/* Midlertidig: vises for de skærme, der ikke er bygget endnu, så links ikke ender blindt. Slettes, når alle er på plads. */
export function NotBuilt() {
  return (
    <main className={styles.screen}>
      <h1 className={styles.title}>Skærmen er ikke bygget endnu</h1>
      <Link href={routes.list}>Tilbage til listen</Link>
    </main>
  )
}
