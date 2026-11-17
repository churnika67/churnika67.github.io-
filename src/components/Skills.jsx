import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, reduceMotion } from '../lib/scroll'
import { skills } from '../data/content'
import { Title } from './Bits'

// Rows of tools drift sideways; scrolling faster makes them rush and lean.
export default function Skills() {
  const root = useRef(null)
  useEffect(() => {
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      const rows = gsap.utils.toArray('.srow-in')
      const tweens = rows.map((row, i) => {
        const dir = i % 2 ? 1 : -1
        gsap.set(row, { xPercent: dir === 1 ? -50 : 0 })
        return gsap.to(row, { xPercent: dir === 1 ? 0 : -50, duration: 38 + i * 6, ease: 'none', repeat: -1 })
      })
      const skew = gsap.quickTo('.srow', 'skewX', { duration: 0.5, ease: 'power3.out' })
      ScrollTrigger.create({
        trigger: root.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (st) => {
          const v = Math.min(Math.abs(st.getVelocity()) / 600, 6)
          tweens.forEach((t) => t.timeScale(1 + v))
          skew(gsap.utils.clamp(-8, 8, st.getVelocity() / -300))
          gsap.delayedCall(0.25, () => { tweens.forEach((t) => gsap.to(t, { timeScale: 1, duration: 0.8 })); skew(0) })
        },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="skills" id="skills" ref={root}>
      <div className="wrap skills-head">
        <Title>The toolbox</Title>
        <p className="side">What I reach for, from SQL queries to multi-GPU training. Scroll fast and watch.</p>
      </div>
      <div className="srows">
        {skills.map((row, i) => (
          <div className="srow" key={i}>
            <div className="srow-in">
              {[...row, ...row, ...row, ...row].map((s, k) => (
                <span className="skill" key={k} style={{ '--h': (i * 47 + k * 23) % 360 }}>{s}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
