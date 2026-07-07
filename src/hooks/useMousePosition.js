import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

/**
 * useMousePosition — tracks mouse position globally and returns a ref
 * that always holds { x, y } in viewport coordinates.
 */
export function useMousePosition() {
  const position = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e) => {
      position.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  return position
}
