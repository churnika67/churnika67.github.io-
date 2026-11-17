import { useEffect, useRef, useState } from 'react'
import { gsap, reduceMotion } from '../lib/scroll'

export default function Loader({ onDone }) {
  const root = useRef(null)
  const [n, setN] = useState(0)

  useEffect(() => {
    const c = { v: 0 }
    const tl = gsap.timeline({ onComplete: onDone })
    const d = reduceMotion ? 0.2 : 1.4
    tl.from('.ld-word span', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.05 })
      .to(c, { v: 100, duration: d, ease: 'power2.inOut', onUpdate: () => setN(Math.round(c.v)) }, 0.1)
      .to('.ld-fill', { clipPath: 'inset(0% 0 0 0)', duration: d, ease: 'power2.inOut' }, 0.1)
      .to('.ld-panel.top', { yPercent: -100, duration: 1, ease: 'expo.inOut' }, '+=0.1')
      .to('.ld-panel.bot', { yPercent: 100, duration: 1, ease: 'expo.inOut' }, '<')
      .to('.ld-center', { scale: 1.6, opacity: 0, duration: 0.7, ease: 'power2.in' }, '<')
    return () => tl.kill()
  }, [onDone])

  return (
    <div className="loader" ref={root} aria-hidden="true">
      <div className="ld-panel top" />
      <div className="ld-panel bot" />
      <div className="ld-center">
        <div className="ld-word">
          {'CMR'.split('').map((ch, i) => <span key={i}>{ch}</span>)}
          <div className="ld-fill">CMR</div>
        </div>
        <div className="ld-count">{String(n).padStart(3, '0')}</div>
      </div>
    </div>
  )
}
