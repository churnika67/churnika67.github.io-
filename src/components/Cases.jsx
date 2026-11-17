import { useEffect, useRef } from 'react'
import { gsap, reduceMotion } from '../lib/scroll'
import { projects, moreProjects } from '../data/content'
import { Title, Arrow, useTilt } from './Bits'
import { ProjectArt } from './Visuals'

function Project({ p, i }) {
  const tilt = useTilt(5)
  return (
    <article className={`proj ${i % 2 ? 'flip' : ''}`} id={`case-${p.id}`} style={{ '--h': p.hue }}>
      <div className="proj-art" ref={tilt}>
        <ProjectArt p={p} single />
        <div className="proj-metric"><b>{p.metric.value}</b><span>{p.metric.label}</span></div>
      </div>
      <div className="proj-text">
        <span className="kicker">{p.kicker}</span>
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

export default function Cases() {
  const root = useRef(null)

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
    <section className="cases" id="projects" ref={root} data-light>
      <div className="wrap cases-head">
        <Title>Things I’ve built</Title>
        <p className="side">Five projects, each tested end to end. Open “How it works” for the details.</p>
      </div>
      <div className="wrap projs">
        {projects.map((p, i) => <Project p={p} i={i} key={p.id} />)}
      </div>

      <div className="wrap more">
        <h3>Also built<span className="dot">.</span></h3>
        <ul>
          {moreProjects.map((m) => (
            <li key={m.name}>
              <a href={m.link} target="_blank" rel="noreferrer">
                <b>{m.name}</b><span>{m.what}</span><Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
