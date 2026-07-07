import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import Lenis from 'lenis'

/**
 * useLenis — initializes Lenis smooth scroll globally.
 * Returns the lenis instance so consumers can use lenis.scrollTo() etc.
 */
export function useLenis() {
  const lenisRef = useRef(null)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    lenisRef.current = lenis

    let animFrame
    function raf(time) {
      lenis.raf(time)
      animFrame = requestAnimationFrame(raf)
    }
    animFrame = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(animFrame)
      lenis.destroy()
    }
  }, [])

  // Handle route change & hash change
  useEffect(() => {
    if (!lenisRef.current) return

    if (hash) {
      const targetId = hash.substring(1)
      let attempts = 0

      const checkAndScroll = () => {
        const el = document.getElementById(targetId)
        if (el) {
          // Small extra delay to ensure the page translation animations are in place
          setTimeout(() => {
            if (lenisRef.current) {
              lenisRef.current.scrollTo(el, { offset: 0, immediate: false })
            }
          }, 50)
        } else if (attempts < 30) { // Retry for up to 1.5 seconds (30 * 50ms)
          attempts++
          setTimeout(checkAndScroll, 50)
        }
      }

      checkAndScroll()
    } else {
      // Instantly scroll to top whenever the route changes (and no hash)
      lenisRef.current.scrollTo(0, { immediate: true })
    }
  }, [pathname, hash])

  return lenisRef
}
