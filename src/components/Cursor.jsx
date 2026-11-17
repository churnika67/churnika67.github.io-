import { useEffect, useRef } from 'react'
import { gsap, reduceMotion } from '../lib/scroll'

// A dot plus a lagging ring that swells over anything clickable.
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    if (reduceMotion || matchMedia('(hover: none)').matches) return
    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08 })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3.out' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3.out' })


    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
      const hot = e.target.closest?.('a, button, input, textarea, summary')
      ring.current.classList.toggle('hot', !!hot)
    }
    const down = () => gsap.to(ring.current, { scale: 0.7, duration: 0.15, yoyo: true, repeat: 1 })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <div className="cur-ring" ref={ring} aria-hidden="true" />
      <div className="cur-dot" ref={dot} aria-hidden="true" />
    </>
  )
}
