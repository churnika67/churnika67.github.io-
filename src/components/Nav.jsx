import { useEffect, useState } from 'react'
import { scrollTo } from '../lib/scroll'
import { profile } from '../data/content'
import { Magnetic } from './Bits'

const links = [
  ['Work', '#work'],
  ['Projects', '#projects'],
  ['Journey', '#journey'],
  ['Skills', '#skills'],
  ['Contact', '#contact'],
]

export default function Nav() {
  const [active, setActive] = useState('')
  const [light, setLight] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement
      h.style.setProperty('--progress', String(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)))
      let cur = ''
      for (const [, id] of links) {
        const el = document.querySelector(id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.45) cur = id
      }
      setActive(cur)
      setScrolled(h.scrollTop > 40)
      // switch nav colors while a light section sits under it
      const y = 40
      setLight([...document.querySelectorAll('[data-light]')].some((el) => {
        const r = el.getBoundingClientRect()
        return r.top <= y && r.bottom >= y && getComputedStyle(el).visibility !== 'hidden'
      }))
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    const id = setInterval(onScroll, 400) // pinned sections move without scrolling the page
    return () => { window.removeEventListener('scroll', onScroll); clearInterval(id) }
  }, [])

  const go = (e, id) => { e.preventDefault(); scrollTo(id) }

  return (
    <header className={`nav ${light ? 'on-light' : ''} ${scrolled ? 'scrolled' : ''}`}>
      <a href="#top" className="logo" onClick={(e) => go(e, '#top')} aria-label="Back to top">
        {profile.shortName}<span className="dot">.</span>
      </a>
      <nav className="pill" aria-label="Sections">
        {links.map(([label, id]) => (
          <a key={id} href={id} className={active === id ? 'on' : ''} onClick={(e) => go(e, id)}>{label}</a>
        ))}
      </nav>
      <Magnetic>
        <a href="#contact" className="cta" onClick={(e) => go(e, '#contact')}>
          <i className="live" /> {profile.status}
        </a>
      </Magnetic>
      <span className="progress" aria-hidden="true" />
    </header>
  )
}
