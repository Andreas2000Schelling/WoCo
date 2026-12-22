import { useLayoutEffect } from 'react'

/* Skærmenes rulleposition, så man lander samme sted, når man går tilbage fra en attraktion. */
const positions = new Map<string, number>()

export function useSavedScroll(screen: string) {
  useLayoutEffect(() => {
    window.scrollTo(0, positions.get(screen) ?? 0)
    const save = () => {
      positions.set(screen, window.scrollY)
    }
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [screen])
}
