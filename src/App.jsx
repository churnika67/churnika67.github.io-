import { useEffect, useState } from 'react'
import { initSmoothScroll, ScrollTrigger } from './lib/scroll'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Work from './components/Work'
import Ring from './components/Ring'
import Cases from './components/Cases'
import Journey from './components/Journey'
import Skills from './components/Skills'
import Contact from './components/Contact'
import { initAnalytics, track } from './lib/analytics'

export default function App() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    initSmoothScroll()
    initAnalytics()
    const onClick = (e) => { if (e.target.closest?.('a[download]')) track('resume-download') }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  useEffect(() => {
    if (!ready) return
    const t = setTimeout(() => ScrollTrigger.refresh(), 300)
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)
    return () => { clearTimeout(t); window.removeEventListener('load', onLoad) }
  }, [ready])

  return (
    <>
      {!ready && <Loader onDone={() => setReady(true)} />}
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Work />
        <Ring />
        <Cases />
        <Journey />
        <Skills />
        <Contact />
      </main>
    </>
  )
}
