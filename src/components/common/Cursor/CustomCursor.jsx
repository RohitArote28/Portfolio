import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

/**
 * CustomCursor
 * ─────────────
 * A premium two-layer cursor:
 *   • dot     — 8px circle that follows instantly
 *   • ring    — 32px ring that follows with 0.12s lag (smooth follower)
 *
 * On hover over interactive elements (a, button, [data-cursor="pointer"])
 * the ring scales up and the dot shrinks — standard premium interaction.
 *
 * Hidden on touch devices via CSS.
 */
export default function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    // Skip on touch devices
    if (window.matchMedia('(hover: none)').matches) return

    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    let mouseX = 0, mouseY = 0
    let ringX = 0, ringY = 0

    // Dot follows mouse instantly via GSAP
    const onMouseMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      gsap.to(dot, {
        x: mouseX,
        y: mouseY,
        duration: 0.08,
        ease: 'power2.out',
      })
    }

    // Ring follows with lag — smooth follower effect
    const ticker = gsap.ticker.add(() => {
      ringX += (mouseX - ringX) * 0.12
      ringY += (mouseY - ringY) * 0.12
      gsap.set(ring, { x: ringX, y: ringY })
    })

    // Hover states
    const onHoverIn = () => {
      gsap.to(dot,  { scale: 0.3, duration: 0.3, ease: 'power2.out' })
      gsap.to(ring, { scale: 1.8, borderColor: 'rgba(139,92,246,0.8)', duration: 0.3, ease: 'power2.out' })
    }
    const onHoverOut = () => {
      gsap.to(dot,  { scale: 1, duration: 0.3, ease: 'power2.out' })
      gsap.to(ring, { scale: 1, borderColor: 'rgba(255,255,255,0.4)', duration: 0.3, ease: 'power2.out' })
    }

    // Click state
    const onMouseDown = () => {
      gsap.to(dot, { scale: 0.6, duration: 0.1 })
      gsap.to(ring, { scale: 0.9, duration: 0.1 })
    }
    const onMouseUp = () => {
      gsap.to(dot, { scale: 1, duration: 0.2 })
      gsap.to(ring, { scale: 1, duration: 0.2 })
    }

    // Enter/leave window
    const onMouseEnter = () => {
      gsap.to([dot, ring], { opacity: 1, duration: 0.3 })
    }
    const onMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 })
    }

    // Delegate hover to interactive elements
    const interactiveSelector = 'a, button, [data-cursor="pointer"], input, textarea, select, label'
    const addHoverListeners = () => {
      document.querySelectorAll(interactiveSelector).forEach((el) => {
        el.addEventListener('mouseenter', onHoverIn)
        el.addEventListener('mouseleave', onHoverOut)
      })
    }

    // MutationObserver to catch dynamically added elements
    const observer = new MutationObserver(addHoverListeners)
    observer.observe(document.body, { childList: true, subtree: true })

    window.addEventListener('mousemove',  onMouseMove)
    window.addEventListener('mousedown',  onMouseDown)
    window.addEventListener('mouseup',    onMouseUp)
    document.addEventListener('mouseenter', onMouseEnter)
    document.addEventListener('mouseleave', onMouseLeave)
    addHoverListeners()

    return () => {
      gsap.ticker.remove(ticker)
      window.removeEventListener('mousemove',  onMouseMove)
      window.removeEventListener('mousedown',  onMouseDown)
      window.removeEventListener('mouseup',    onMouseUp)
      document.removeEventListener('mouseenter', onMouseEnter)
      document.removeEventListener('mouseleave', onMouseLeave)
      observer.disconnect()
    }
  }, [])

  return (
    <>
      {/* Dot — instant follower */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="
          pointer-events-none fixed top-0 left-0 z-[9999]
          h-2 w-2 -translate-x-1/2 -translate-y-1/2
          rounded-full bg-white
          hidden [@media(hover:hover)]:block
        "
      />
      {/* Ring — lagging follower */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="
          pointer-events-none fixed top-0 left-0 z-[9998]
          h-8 w-8 -translate-x-1/2 -translate-y-1/2
          rounded-full border border-white/40
          hidden [@media(hover:hover)]:block
          opacity-0
        "
      />
    </>
  )
}
