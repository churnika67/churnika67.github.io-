import { useEffect, useRef } from 'react'
import { gsap, reduceMotion } from '../lib/scroll'

// A dot plus a lagging ring that swells over anything clickable and leaves a short comet trail.
export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const trail = useRef(null)

  useEffect(() => {
    if (reduceMotion || matchMedia('(hover: none)').matches) return
    document.documentElement.classList.add('has-cursor')
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08 })
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08 })
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3.out' })
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3.out' })

    const canvas = trail.current
    const ctx = canvas.getContext('2d')
    const pts = []
    const resize = () => {
      canvas.width = innerWidth * devicePixelRatio
      canvas.height = innerHeight * devicePixelRatio
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0)
    }
    resize()

    const move = (e) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY)
      pts.push({ x: e.clientX, y: e.clientY, life: 1 })
      if (pts.length > 28) pts.shift()
      const hot = e.target.closest?.('a, button, input, textarea, .rcard, .job')
      ring.current.classList.toggle('hot', !!hot)
    }
    const draw = () => {
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i]
        b.life *= 0.93
        ctx.strokeStyle = `hsla(${250 + i * 3}, 95%, 68%, ${b.life * 0.5})`
        ctx.lineWidth = b.life * 6
        ctx.lineCap = 'round'
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
      }
      while (pts.length && pts[0].life < 0.02) pts.shift()
    }
    const down = () => gsap.to(ring.current, { scale: 0.7, duration: 0.15, yoyo: true, repeat: 1 })
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('pointerdown', down)
    window.addEventListener('resize', resize)
    gsap.ticker.add(draw)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('resize', resize)
      gsap.ticker.remove(draw)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [])

  return (
    <>
      <canvas className="trail" ref={trail} aria-hidden="true" />
      <div className="cur-ring" ref={ring} aria-hidden="true" />
      <div className="cur-dot" ref={dot} aria-hidden="true" />
    </>
  )
}
