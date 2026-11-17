import { useEffect, useRef } from 'react'
import { gsap, reduceMotion, pointer } from '../lib/scroll'
import { profile, intro } from '../data/content'
import Orb from '../three/Orb'

export default function Hero({ ready }) {
  const root = useRef(null)
  const word = useRef(null)

  // pointer-driven 3D tilt on the big name
  useEffect(() => {
    if (reduceMotion) return
    const el = word.current
    const rx = gsap.quickTo(el, 'rotationX', { duration: 1, ease: 'power3.out' })
    const ry = gsap.quickTo(el, 'rotationY', { duration: 1, ease: 'power3.out' })
    const tick = () => { rx(pointer.y * 6); ry(pointer.x * -8) }
    gsap.ticker.add(tick)
    return () => gsap.ticker.remove(tick)
  }, [])

  // scroll choreography: created on mount so pin order matches page order
  useEffect(() => {
    if (reduceMotion) return
    const q = gsap.utils.selector(root)
    const ctx = gsap.context(() => {
      // the white band swallows the screen, the name sinks away, the orb drifts
      const mm = gsap.matchMedia()
      mm.add({ wide: '(min-width: 821px)', narrow: '(max-width: 820px)' }, (c) => {
        const wide = c.conditions.wide
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top top', end: '+=160%', scrub: 0.8, pin: true },
        })
        tl.to(q('.big'), { yPercent: -40, scale: 0.86, opacity: 0, ease: 'none', duration: 0.5 }, 0)
          .to(q('.band'), { height: '100%', borderRadius: 0, ease: 'power2.inOut', duration: 0.5 }, 0)
          .to(q('.band-a'), { y: -60, opacity: 0, duration: 0.25 }, 0.05)
          .to(q('.hero-orb'), { x: wide ? '-51vw' : '0vw', y: wide ? '-23vh' : '-30vh', scale: wide ? 0.32 : 0.45, rotate: 120, ease: 'power1.inOut', duration: 1 }, 0)
          .fromTo(q('.band-b'), { opacity: 0, y: 60 }, { opacity: 1, y: 0, duration: 0.25 }, 0.3)
          .fromTo(q('.band-b .stmt .wi'), { opacity: 0.12 }, { opacity: 1, stagger: 0.02, duration: 0.1 }, 0.45)
          .to({}, { duration: 0.15 })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  // entrance, once the loader lifts
  useEffect(() => {
    if (!ready) return
    const q = gsap.utils.selector(root)
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from(q('.big .ch'), { yPercent: 120, rotateX: -90, opacity: 0, duration: 1.4, stagger: 0.06 })
        .from(q('.band'), { yPercent: 100, duration: 1.4 }, 0.25)
        .from(q('.hero-orb > *'), { scale: 0.2, opacity: 0, rotate: -40, duration: 1.8 }, 0.4)
        .from(q('.hero-meta > *'), { y: 20, opacity: 0, duration: 1, stagger: 0.08 }, 0.6)
        .from(q('.band-a .wi'), { yPercent: 110, duration: 1.1, stagger: 0.04 }, 0.7)
    }, root)
    return () => ctx.revert()
  }, [ready])

  const name = profile.firstName
  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-meta">
        <span>{profile.roles.join(' · ')}</span>
        <span>M.S. Data Science · Dec 2026</span>
        <span>{profile.location}</span>
      </div>

      <div className="big-wrap">
        <h1 className="big" ref={word} aria-label={profile.name}>
          {name.split('').map((c, i) => <span className="ch" key={i} aria-hidden="true">{c}</span>)}
          <span className="ch dot" aria-hidden="true">.</span>
        </h1>
      </div>

      <div className="band">
        <div className="band-a">
          <p className="band-title">
            {'I build data pipelines, ML systems & software people use.'.split(' ').map((w, i) => (
              <span className="w" key={i}><span className="wi">{w}</span> </span>
            ))}
          </p>
          <p className="band-note">Churnika Marappa Reddy · M.S. Data Science at the University at Buffalo, graduating Dec 2026. Scroll for the magic ↓</p>
        </div>
        <div className="band-b">
          <figure className="portrait">
            <img src={profile.photo} alt="Churnika Marappa Reddy" width="640" height="640" />
          </figure>
          <div className="band-b-text">
          <span className="eyebrow">Hello, I’m Churnika</span>
          <p className="lead">{intro.lead}</p>
          <p className="stmt">
            {intro.statement.split(' ').map((w, i) => (
              <span className="w" key={i}><span className="wi">{w}</span> </span>
            ))}
          </p>
          </div>
        </div>
      </div>

      <Orb className="hero-orb" />
    </section>
  )
}
