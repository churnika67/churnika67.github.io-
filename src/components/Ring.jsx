import { useEffect, useRef, useState } from 'react'
import { gsap, reduceMotion, scrollTo } from '../lib/scroll'
import { projects } from '../data/content'
import { Title } from './Bits'
import { ProjectArt } from './Visuals'

// The projects orbit on a 3D cylinder. Scrolling spins the ring.
export default function Ring() {
  const root = useRef(null)
  const ring = useRef(null)
  const [active, setActive] = useState(0)
  const n = projects.length
  const step = 360 / n

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!reduceMotion) gsap.from('.ring-head .title', { yPercent: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 75%' } })
      if (reduceMotion) return
      gsap.fromTo(ring.current, { rotateY: 40, rotateX: -6 }, {
        rotateY: -(360 - step) - 0.0001,
        rotateX: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: `+=${n * 55}%`, scrub: 0.8, pin: true,
          onUpdate: (st) => {
            const rot = 40 - st.progress * (40 + 360 - step)
            setActive(Math.max(0, Math.min(n - 1, Math.round(-rot / step))))
          },
        },
      })
    }, root)
    return () => ctx.revert()
  }, [n, step])

  const p = projects[active]
  return (
    <section className="ring-sec" id="projects" ref={root}>
      <div className="ring-head wrap">
        <Title>Things I’ve built</Title>
        <p className="side">Five systems, each tested end to end. Keep scrolling to spin the ring, or tap a card to open the case file.</p>
      </div>

      <div className="ring-stage">
        <div className="ring" ref={ring} style={{ '--n': n }}>
          {projects.map((proj, i) => (
            <button
              key={proj.id}
              className={`rcard ${i === active ? 'on' : ''}`}
              style={{ '--i': i, '--h': proj.hue, transform: `rotateY(${i * step}deg) translateZ(var(--r))` }}
              onClick={() => scrollTo(`#case-${proj.id}`)}
              aria-label={`Open ${proj.name} case file`}
            >
              <ProjectArt p={proj} single />
              <span className="rcard-cap">
                <b>{proj.name}</b>
                <em>{proj.kicker}</em>
              </span>
            </button>
          ))}
        </div>
        <div className="ring-floor" aria-hidden="true" />
      </div>

      <div className="ring-info wrap" aria-live="polite">
        <div className="ri-count">
          <b>{String(active + 1).padStart(2, '0')}</b><span>/ {String(n).padStart(2, '0')}</span>
        </div>
        <div className="ri-text" key={p.id}>
          <h3>{p.name}</h3>
          <p>{p.blurb}</p>
        </div>
        <div className="ri-metric" key={p.id + 'm'}>
          <b>{p.metric.value}</b>
          <span>{p.metric.label}</span>
        </div>
      </div>
    </section>
  )
}
