import { useEffect, useRef, useState } from 'react'
import { gsap, reduceMotion } from '../lib/scroll'
import { journey } from '../data/content'
import { Title } from './Bits'

// A dial: each degree and certification sits on an arc, and a knob travels along it with the scroll.
const R = 210
const C = 250
const START = -200 // degrees
const SWEEP = 220
const polar = (deg) => {
  const a = (deg * Math.PI) / 180
  return [C + R * Math.cos(a), C + R * Math.sin(a)]
}
const arcPath = (from, to) => {
  const [x1, y1] = polar(from)
  const [x2, y2] = polar(to)
  return `M${x1} ${y1} A${R} ${R} 0 ${to - from > 180 ? 1 : 0} 1 ${x2} ${y2}`
}

export default function Journey() {
  const root = useRef(null)
  const knob = useRef(null)
  const fill = useRef(null)
  const [active, setActive] = useState(0)
  const n = journey.length
  const angle = (i) => START + (SWEEP * i) / (n - 1)

  useEffect(() => {
    const place = (p) => {
      const deg = START + SWEEP * p
      const [x, y] = polar(deg)
      knob.current?.setAttribute('transform', `translate(${x} ${y})`)
      if (fill.current) fill.current.style.strokeDashoffset = String(1 - p)
      setActive(Math.round(p * (n - 1)))
    }
    place(0)
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      gsap.to({}, {
        scrollTrigger: {
          trigger: root.current, start: 'top top', end: `+=${n * 40}%`, pin: true, scrub: 0.6,
          onUpdate: (st) => place(st.progress),
        },
      })
    }, root)
    return () => ctx.revert()
  }, [n])

  const j = journey[active]
  return (
    <section className="journey" id="journey" ref={root} data-light>
      <div className="wrap journey-grid">
        <div className="dial">
          <svg viewBox="0 0 500 500" aria-hidden="true">
            <path d={arcPath(START, START + SWEEP)} className="track" />
            <path d={arcPath(START, START + SWEEP)} className="fill" ref={fill} pathLength="1" />
            {journey.map((m, i) => {
              const [x, y] = polar(angle(i))
              return <circle key={i} cx={x} cy={y} r={i <= active ? 7 : 5} className={`tick ${i <= active ? 'done' : ''} ${m.kind === 'Degree' ? 'deg' : ''}`} />
            })}
            <g ref={knob}>
              <circle r="18" className="knob-halo" />
              <circle r="10" className="knob" />
            </g>
          </svg>
          <div className="dial-center">
            <b>{String(active + 1).padStart(2, '0')}</b>
            <span>of {String(n).padStart(2, '0')}</span>
          </div>
        </div>

        <div className="journey-text">
          <Title>Learning, on record</Title>
          <div className="jt-active" key={active}>
            <span className="kind">{j.kind} · {j.when}</span>
            <h3>{j.title}</h3>
            <p>{j.where}</p>
          </div>
          <ol className="jt-list">
            {journey.map((m, i) => (
              <li key={i} className={i === active ? 'on' : i < active ? 'past' : ''}>
                <span>{m.title}</span><em>{m.where.split(' · ')[0]}</em>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
