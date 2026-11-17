import { useEffect, useRef } from 'react'
import { gsap, reduceMotion } from '../lib/scroll'
import { projects, moreProjects } from '../data/content'
import { Title, Arrow } from './Bits'
import { ProjectArt } from './Visuals'

// Case files stack on top of each other like a deck as you scroll.
export default function Cases() {
  const root = useRef(null)

  useEffect(() => {
    if (reduceMotion) return
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.case')
      if (matchMedia('(min-width: 821px)').matches) cards.forEach((card, i) => {
        const next = cards[i + 1]
        if (!next) return
        gsap.to(card.querySelector('.case-in'), {
          scale: 0.9 + i * 0.012,
          filter: 'brightness(0.82)',
          ease: 'none',
          scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 20%', scrub: true },
        })
      })
      if (!reduceMotion) gsap.from('.more li', { y: 30, opacity: 0, stagger: 0.06, duration: 0.9, ease: 'expo.out', scrollTrigger: { trigger: '.more', start: 'top 85%' } })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="cases" ref={root} data-light>
      <div className="wrap cases-head">
        <Title>Case files</Title>
        <p className="side">The problem, what I built, and what it measured. Click through to the code.</p>
      </div>
      <div className="wrap deck">
        {projects.map((p, i) => (
          <article className="case" id={`case-${p.id}`} key={p.id} style={{ '--i': i, '--h': p.hue }}>
            <div className="case-in">
              <div className="case-text">
                <span className="kicker">{String(i + 1).padStart(2, '0')} · {p.kicker}</span>
                <h3>{p.name}</h3>
                <dl>
                  <div><dt>Problem</dt><dd>{p.problem}</dd></div>
                  <div><dt>Built</dt><dd>{p.approach}</dd></div>
                  <div><dt>Result</dt><dd>{p.result}</dd></div>
                </dl>
                <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
                <div className="case-links">
                  {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="btn dark">Code <Arrow /></a>}
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="btn ghost">Live demo <Arrow /></a>}
                </div>
              </div>
              <div className="case-art">
                <ProjectArt p={p} />
                <div className="case-metric"><b>{p.metric.value}</b><span>{p.metric.label}</span></div>
              </div>
            </div>
          </article>
        ))}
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
