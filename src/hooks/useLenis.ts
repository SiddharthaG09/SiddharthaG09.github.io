import { useEffect } from 'react'
import Lenis from 'lenis'

/**
 * Inertial smooth scrolling. Gentle lerp so the page feels weighted without
 * fighting the user. No-op when the user prefers reduced motion.
 */
export function useLenis() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      lerp: 0.12,
      wheelMultiplier: 1,
      anchors: true,
    })
    // handle for debugging and scripted scrolling (e.g. browser QA)
    ;(window as Window & { __lenis?: Lenis }).__lenis = lenis

    let rafId: number
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])
}
