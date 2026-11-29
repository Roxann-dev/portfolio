import { useEffect } from 'react'
import Lenis from 'lenis'

let lenis = null

export function scrollToHash(hash) {
  const target = document.querySelector(hash)
  if (!target) return
  if (lenis) lenis.scrollTo(target, { offset: -72, duration: 1.4 })
  else target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  history.replaceState(null, '', hash)
}

export function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
    let frame
    const raf = (time) => {
      lenis.raf(time)
      frame = requestAnimationFrame(raf)
    }
    frame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(frame)
      lenis.destroy()
      lenis = null
    }
  }, [])
}
