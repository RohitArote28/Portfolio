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
  const prevPathnameRef = useRef(pathname)

  useEffect(() => {
    // Only initialize smooth scroll container on desktop devices (width >= 768px) for native mobile scroll physics
    if (window.innerWidth < 768) {
      return
    }

    const lenis = new Lenis({
      lerp: 0.085, // Premium inertia, highly responsive and buttery-smooth
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.2,
      infinite: false,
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
    if (lenisRef.current) {
      if (hash) {
        const targetId = hash.substring(1)
        let attempts = 0

        const checkAndScroll = () => {
          const el = document.getElementById(targetId)
          if (el) {
            const isSamePage = prevPathnameRef.current === pathname
            if (isSamePage) {
              setTimeout(() => {
                if (lenisRef.current) {
                  lenisRef.current.scrollTo(el, { offset: 0, immediate: false })
                }
              }, 50)
            } else {
              // Delay instant scroll until transition fades out old page (250ms)
              setTimeout(() => {
                if (lenisRef.current) {
                  lenisRef.current.scrollTo(el, { offset: 0, immediate: true })
                }
              }, 250)
            }
          } else if (attempts < 30) {
            attempts++
            setTimeout(checkAndScroll, 50)
          }
        }

        checkAndScroll()
      } else {
        const isSamePage = prevPathnameRef.current === pathname
        if (isSamePage) {
          lenisRef.current.scrollTo(0, { immediate: false })
        } else {
          // Delay top scroll to let exit transition finish smoothly without layout jumps
          setTimeout(() => {
            if (lenisRef.current) {
              lenisRef.current.scrollTo(0, { immediate: true })
            }
          }, 250)
        }
      }
    } else {
      // Fallback for native mobile scroll response
      if (hash) {
        const targetId = hash.substring(1)
        const el = document.getElementById(targetId)
        if (el) {
          const isSamePage = prevPathnameRef.current === pathname
          if (isSamePage) {
            el.scrollIntoView({ behavior: 'smooth' })
          } else {
            // Delay instant scroll until transition fades out old page (250ms)
            setTimeout(() => {
              el.scrollIntoView({ behavior: 'auto' })
            }, 250)
          }
        }
      } else {
        const isSamePage = prevPathnameRef.current === pathname
        if (isSamePage) {
          window.scrollTo({ top: 0, left: 0, behavior: 'smooth' })
        } else {
          // Delay top scroll to let exit transition finish smoothly without layout jumps
          setTimeout(() => {
            window.scrollTo({
              top: 0,
              left: 0,
              behavior: 'instant'
            })
          }, 250)
        }
      }
    }
    prevPathnameRef.current = pathname
  }, [pathname, hash])

  return lenisRef
}
