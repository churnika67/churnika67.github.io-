import { useEffect, useRef, useState } from 'react'
import { gsap, reduceMotion } from '../lib/scroll'
import { profile, site } from '../data/content'
import { track } from '../lib/analytics'
import Orb from '../three/Orb'
import { Magnetic, Arrow } from './Bits'

export default function Contact() {
  const root = useRef(null)
  const [f, setF] = useState({ name: '', email: '', message: '', _honey: '' })
  const [status, setStatus] = useState('idle') // idle | sending | ok | err
  const [copied, setCopied] = useState(false)

  // Email links: always copy the address too. Inside an embedded preview (an iframe),
  // mail links can't open, so we only copy there instead of navigating to an error page.
  const onEmail = (e) => {
    const embedded = window.self !== window.top
    if (embedded) e.preventDefault()
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 2600) }
    try {
      navigator.clipboard.writeText(profile.email).then(done, done)
    } catch { done() }
    track('email-click')
  }
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!reduceMotion) gsap.from('.talk .ch', {
        yPercent: 120, rotateX: -80, opacity: 0, stagger: 0.05, duration: 1.3, ease: 'expo.out',
        scrollTrigger: { trigger: '.talk', start: 'top 85%' },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Hello from your portfolio')}&body=${encodeURIComponent(f.message)}`

  // Sends straight to the inbox via FormSubmit (GitHub Pages has no server of its own).
  const submit = async (e) => {
    e.preventDefault()
    if (f._honey) return
    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${site.formEmail}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: f.name, email: f.email, _replyto: f.email,
          _subject: `Portfolio message from ${f.name}`,
          message: f.message, _template: 'table', _captcha: 'false',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) === 'false') throw new Error('send failed')
      setStatus('ok')
      track('contact-form-sent')
      setF({ name: '', email: '', message: '', _honey: '' })
    } catch {
      setStatus('err')
    }
  }

  const links = [
    ['Email', profile.email, `mailto:${profile.email}`],
    ['LinkedIn', 'in/churnika', profile.socials.linkedin],
    ['GitHub', 'churnika67', profile.socials.github],
  ]

  return (
    <section className="contact" id="contact" ref={root}>
      <div className="talk-wrap">
        <h2 className="talk" aria-label="Let’s talk">
          {'Let’s talk'.split('').map((c, i) => <span className="ch" key={i} aria-hidden="true">{c === ' ' ? ' ' : c}</span>)}
          <span className="ch dot" aria-hidden="true">.</span>
        </h2>
        <Orb className="contact-orb" spin={-1} />
      </div>

      <div className="wrap contact-grid">
        <div className="contact-left">
          <p className="contact-lead">Hiring for data engineering, ML or software engineering? I graduate in December 2026 and I’m ready to build.</p>
          <div className="contact-ctas">
            <Magnetic><a className="btn blue" href={`mailto:${profile.email}`} onClick={onEmail}>Email me <Arrow /></a></Magnetic>
            <Magnetic><a className="btn ghost-light" href={profile.resume} download={profile.resumeFileName}>Download resume <Arrow /></a></Magnetic>
          </div>
          <ul className="clinks">
            {links.map(([k, v, href]) => (
              <li key={k}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" onClick={href.startsWith('mailto') ? onEmail : undefined}>
                  <span className="k">{k}</span><span className="v">{v}</span><Arrow />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form className="cform" onSubmit={submit}>
          <label>Name<input required value={f.name} onChange={set('name')} autoComplete="name" /></label>
          <label>Email<input type="email" required value={f.email} onChange={set('email')} autoComplete="email" /></label>
          <label>Message<textarea required rows="4" value={f.message} onChange={set('message')} /></label>
          <input className="hp" tabIndex={-1} autoComplete="off" value={f._honey} onChange={set('_honey')} aria-hidden="true" />
          <button className="btn blue" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send message'}
          </button>
          {status === 'ok' && <p className="fstatus ok" role="status">Thanks! It’s on its way.</p>}
          {status === 'err' && <p className="fstatus err" role="alert">Couldn’t send right now. Email me at <a href={mailto} onClick={onEmail} className="sel">{profile.email}</a> (tap to copy).</p>}
        </form>
      </div>

      <div className={`toast ${copied ? 'show' : ''}`} role="status" aria-live="polite">Email copied: {profile.email}</div>

      <footer className="footer wrap">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Built with React, Three.js &amp; GSAP · Buffalo, NY</span>
      </footer>
    </section>
  )
}
