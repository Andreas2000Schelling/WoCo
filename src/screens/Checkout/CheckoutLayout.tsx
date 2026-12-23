import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react'
import { IconButton } from '../../components/IconButton/IconButton'
import { ProgressBar } from '../../components/ProgressBar/ProgressBar'
import { productImages, products } from '../../data/products'
import type { Product } from '../../components/ProductSwitch/ProductSwitch'
import { goBack, navigate, routes } from '../../routes'
import styles from './CheckoutLayout.module.css'

const stepCount = 4

type CheckoutLayoutProps = {
  product: Product
  step: number
  /* Trinnets navn i fremdriften, f.eks. "Antal deltagere". */
  stepName: string
  title: string
  /* Skærmen før, hvis trinnet er åbnet direkte. */
  backHref: string
  closable?: boolean
  /* Bjælken i bunden, som bliver stående, når man ruller. */
  footer: ReactNode
  /* En høj bjælke ville dække for meget på lave skærme. Dér ruller den med. */
  tallFooter?: boolean
  children: ReactNode
}

/* Rammen om de fire trin i købsflowet: tilbage, luk, fremdrift, kortet man køber, og bjælken i bunden. */
export function CheckoutLayout({
  product,
  step,
  stepName,
  title,
  backHref,
  closable = true,
  footer,
  tallFooter = false,
  children,
}: CheckoutLayoutProps) {
  const titleRef = useRef<HTMLHeadingElement>(null)
  const { checkoutTitle, checkoutText } = products[product]

  /* Nyt trin: start øverst, og flyt fokus til overskriften, så skærmlæsere hører, hvor man er. */
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    titleRef.current?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    document.title = `${title} – WoCo`
  }, [title])

  return (
    <div className={styles.screen}>
      <main className={styles.main}>
        <div className={styles.controls}>
          <IconButton label="Tilbage" icon="arrow-left" onClick={() => goBack(backHref)} />
          {closable && <IconButton label="Luk" icon="close" onClick={() => navigate(routes.map)} />}
        </div>
        <ProgressBar label={`Trin ${step}/${stepCount} - ${stepName}`} value={step} max={stepCount} />
        <div className={styles.product}>
          <img src={productImages[product]} alt="" className={styles.image} />
          <div>
            <p className={styles.productText}>{checkoutText}</p>
            <p className={styles.productTitle}>{checkoutTitle}</p>
          </div>
        </div>
        <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
          {title}
        </h1>
        {children}
      </main>
      <div className={[styles.footer, tallFooter && styles.tall].filter(Boolean).join(' ')}>{footer}</div>
    </div>
  )
}
