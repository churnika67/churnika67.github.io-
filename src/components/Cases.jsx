import { useEffect, useRef, useState } from 'react'
import { gsap, ScrollTrigger, reduceMotion } from '../lib/scroll'
import { projects, moreProjects, domains } from '../data/content'
import { Title, Arrow, useTilt } from './Bits'
import { ProjectArt } from './Visuals'

function Project({ p, i, show }) {
  const tilt = useTilt(5)
  return (
    <article className={`proj ${i % 2 ? 'flip' : ''}`} id={`case-${p.id}`} style={{ '--h': p.hue }} hidden={!show}>
      <div className="proj-art" ref={tilt}>
        <ProjectArt p={p} single />
        <div className="proj-metric"><b>{p.metric.value}</b><span>{p.metric.label}</span></div>
      </div>
      <div className="proj-text">
        <span className="kicker">{p.kicker}</span>
        <div className="dchips">{p.domains.map((d) => <span key={d}>{labelOf(d)}</span>)}</div>
        <h3>{p.name}</h3>
        <p className="proj-blurb">{p.blurb}</p>
        <p className="proj-result">{p.result}</p>
        <details className="proj-more">
          <summary>How it works</summary>
          <p><b>The problem.</b> {p.problem}</p>
          <p><b>What I built.</b> {p.approach}</p>
        </details>
        <div className="tags">{p.tags.slice(0, 5).map((t) => <span key={t}>{t}</span>)}</div>
        <div className="case-links">
          {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="btn dark">Code <Arrow /></a>}
          {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn ghost">Live demo <Arrow /></a>}
        </div>
      </div>
    </article>
  )
}

const labelOf = (id) => domains.find((d) => d.id === id)?.label ?? id
const count = (id) => id === 'all'
  ? projects.length + moreProjects.length
  : [...projects, ...moreProjects].filter((p) => p.domains.includes(id)).length

export default function Cases() {
  const root = useRef(null)
  const [filter, setFilter] = useState('all')
  const match = (p) => filter === 'all' || p.domains.includes(filter)
  const shown = projects.filter(match)
  const more = moreProjects.filter(match)

  // the section changes height, so recompute the pinned sections below it
  useEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 60)
    if (!reduceMotion) gsap.fromTo(root.current.querySelectorAll('.proj:not([hidden]), .more li'), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'expo.out', overwrite: true })
    return () => clearTimeout(t)
  }, [filter])

  useEffect(() => {
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.proj').forEach((el) => {
        gsap.from(el.querySelector('.proj-art'), {
          clipPath: 'inset(12% 12% 12% 12% round 28px)', scale: 0.92, duration: 1.4, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 80%' },
        })
        gsap.from(el.querySelectorAll('.proj-text > *'), {
          y: 28, opacity: 0, duration: 1, stagger: 0.07, ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 75%' },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="cases" id="projects" ref={root}>
      <div className="wrap cases-head">
        <Title>Things I’ve built</Title>
        <p className="side">Sorted by domain. Pick one, and open “How it works” on any project for the details.</p>
      </div>
      <div className="wrap">
        <div className="tabs" role="tablist" aria-label="Filter projects by domain">
          {domains.map((d) => (
            <button key={d.id} role="tab" aria-selected={filter === d.id} className={filter === d.id ? 'on' : ''} onClick={() => setFilter(d.id)}>
              {d.label} <em>{count(d.id)}</em>
            </button>
          ))}
        </div>
      </div>
      <div className="wrap projs">
        {projects.map((p) => <Project p={p} i={shown.indexOf(p)} show={match(p)} key={p.id} />)}
      </div>

      <div className="wrap more" hidden={!more.length}>
        <h3>{shown.length ? 'Also built' : 'Projects'}<span className="dot">.</span></h3>
        <ul>
          {more.map((m) => (
            <li key={m.name}>
              <a href={m.link} target="_blank" rel="noreferrer">
                <b>{m.name}</b><span>{m.what} · {m.domains.map(labelOf).join(', ')}</span><Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
