import { useEffect, useRef } from 'react'
import { gsap, reduceMotion } from '../lib/scroll'
import { experience } from '../data/content'
import { Title, useTilt } from './Bits'

function JobCard({ job, i }) {
  const tilt = useTilt(6)
  return (
    <article className="job" ref={tilt} style={{ '--h': job.hue }}>
      <div className="job-art" aria-hidden="true">
        <span className="job-num">0{i + 1}</span>
        <span className="blob b1" /><span className="blob b2" /><span className="blob b3" />
        <span className="chip">{job.period}</span>
      </div>
      <div className="job-body">
        <p className="job-org">{job.org} <em>· {job.note}</em></p>
        <h3>{job.role}</h3>
        <p className="job-sum">{job.summary}</p>
        <ul>{job.points.map((p, k) => <li key={k}>{p}</li>)}</ul>
        <div className="tags">{job.tags.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
      <span className="glare" aria-hidden="true" />
    </article>
  )
}

export default function Work() {
  const root = useRef(null)
  const track = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!reduceMotion) gsap.from('.work-head .title', { yPercent: 40, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 75%' } })
      if (reduceMotion || matchMedia('(max-width: 820px)').matches) return
      const dist = () => Math.max(0, track.current.scrollWidth - window.innerWidth + 48)
      const tween = gsap.to(track.current, {
        x: () => -dist(),
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${dist()}`, scrub: 0.6, pin: true, invalidateOnRefresh: true },
      })
      // each card swings in from a slight 3D angle as it enters
      gsap.utils.toArray('.job').forEach((card) => {
        gsap.fromTo(card, { rotateY: -18, z: -120, opacity: 0.35 }, {
          rotateY: 0, z: 0, opacity: 1, ease: 'none',
          scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left 100%', end: 'left 55%', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="work" id="work" ref={root}>
      <div className="work-head wrap">
        <Title>Where I’ve worked</Title>
        <p className="side">Production services, research code and client work. Real numbers, nothing rounded up.</p>
      </div>
      <div className="work-track" ref={track}>
        {experience.map((job, i) => <JobCard job={job} i={i} key={job.role + job.org} />)}
        <div className="job end" aria-hidden="true"><span>more coming<span className="dot">.</span></span></div>
      </div>
    </section>
  )
}
