import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { profile, projects, skills, experience } from './data.js'
import photo from '../assets/balakumar_v.png'
import experiencephoto from '../assets/experience.png'
import './spotlight.css'
import Motion from './Motion.jsx'
import video from '../assets/intro.mp4'

// the 3D library is big, so it is downloaded only when the work section is close
const Phone = lazy(() => import('./Phone.jsx'))
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

const NAV = ['home', 'about', 'work', 'skills', 'journey', 'contact']
const STATS = [[3, '+', 'years with Flutter'], [4, '+', 'years in software'], [20, '%', 'faster load times']]
const JOURNEY = [
  ['2016 to 2019', 'BCA', 'Mannar Thirumalai Naicker College'],
  ['2022', 'Introduction to Flutter', 'Simplilearn'],
  ['Nov 2022 to now', experience.role, experience.company],
]

function Count({ end, suffix }) {
  const [n, setN] = useState(() => (reduceMotion() ? end : 0))
  useEffect(() => {
    if (reduceMotion()) return
    let frame, first
    const tick = (t) => {
      first ??= t
      const p = Math.min((t - first) / 1600, 1)
      setN(Math.round(end * (1 - (1 - p) ** 3)))
      if (p < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [end])
  return <b>{n}{suffix}</b>
}

// 3D tilt that follows the pointer
const tilt = (e) => {
  if (e.pointerType !== 'mouse') return
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 14 + 'deg')
  e.currentTarget.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 14 + 'deg')
}
const flat = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

export default function App() {
  const [active, setActive] = useState(0)
  const [fontsReady, setFontsReady] = useState(false)
  const [copied, setCopied] = useState('')
  const [exploded, setExploded] = useState(false)
  const project = projects[active]
  const [current, setCurrent] = useState('home')
  const navRef = useRef(null)
  const deviceRef = useRef(null)
  const [near, setNear] = useState(false)

  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setNear(true); seen.disconnect() }
    }, { rootMargin: '600px' })
    seen.observe(deviceRef.current)
    return () => seen.disconnect()
  }, [])

  // mark the nav link of the section that is on screen
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const line = innerHeight * 0.4
      let id = NAV[0]
      NAV.forEach((n) => { if (document.getElementById(n).getBoundingClientRect().top <= line) id = n })
      if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) id = NAV[NAV.length - 1]
      setCurrent(id)
    }
    const queue = () => { frame ||= requestAnimationFrame(update) }
    update()
    addEventListener('scroll', queue, { passive: true })
    addEventListener('resize', queue)
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(frame) }
  }, [])

  // on narrow screens, slide the nav so the marked link stays visible
  useEffect(() => {
    const nav = navRef.current
    const link = nav.querySelector('[aria-current]')
    if (link) nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' })
  }, [current])

  useEffect(() => { document.fonts?.ready.then(() => setFontsReady(true)) }, [])

  const copy = async (value) => {
    try { await navigator.clipboard.writeText(value); setCopied(value) } catch { setCopied('failed:' + value) }
  }

  const cardsRef = useRef(null)
  const [slide, setSlide] = useState(0)

  // find the card nearest the middle of the row
  const onSwipe = (e) => {
    const box = e.currentTarget.getBoundingClientRect()
    const middle = box.left + box.width / 2
    const gaps = [...e.currentTarget.children].map((c) => {
      const r = c.getBoundingClientRect()
      return Math.abs(r.left + r.width / 2 - middle)
    })
    setSlide(gaps.indexOf(Math.min(...gaps)))
  }

  const goTo = (i) => cardsRef.current.children[i].scrollIntoView({
    behavior: reduceMotion() ? 'auto' : 'smooth', block: 'nearest', inline: 'center',
  })

  return (
    <div className="pf">
      <Motion />
      <nav className="pill" ref={navRef} aria-label="Sections">
        {NAV.map((id) => (
          <a key={id} href={'#' + id} aria-current={current === id ? 'location' : undefined}>
            {id[0].toUpperCase() + id.slice(1)}
          </a>
        ))}
      </nav>

      <section id="home" className="top">
        <div className="giant" aria-hidden="true">FLUTTER</div>
       <img src={photo} alt={profile.name} height="450" />
{/* <video src={video} autoPlay loop muted playsInline disablePictureInPicture aria-hidden="true" />     */}
        <div className="who">
          <h3>Hi, I’m</h3>
          <h1>{profile.name}</h1>
          <p>{profile.role} in {profile.location}. I build Android and iOS apps from idea to release.</p>
          <a className="go" href="#work">View my work</a>
          <a className="go line" href="./Balakumar_V_Flutter_Developer_Resume.pdf" download>Download resume</a>
        </div>
        <ul className="nums">{STATS.map(([n, s, t]) => <li key={t}><Count end={n} suffix={s} /><span>{t}</span></li>)}</ul>
      </section>

<section id="about" className="wrap two">
        <div>
  <h2>Experience</h2>
 <img className="exp-photo" src={experiencephoto} alt={profile.name} width="300" height="450" />
</div>
        <ul className="list">{experience.points.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>

      <section id="work" className="wrap">
        <h2>Apps I’ve built</h2>
       <div className="cards" ref={cardsRef} onScroll={onSwipe}>
  {projects.map((p, i) => (
    <button key={p.id} className="card" aria-pressed={i === active} style={{ '--c': p.color }}
      onClick={() => setActive(i)} onPointerMove={tilt} onPointerLeave={flat}>
      <b>{p.name}</b><span>{p.kind}</span>
    </button>
  ))}
</div>
<div className="dots">
  {projects.map((p, i) => (
    <button key={p.id} aria-label={`Scroll to ${p.name}`} aria-current={i === slide || undefined}
      onClick={() => goTo(i)} />
  ))}
</div>
        <div className="show">
          <div className="device" ref={deviceRef}>
            {near
              ? <Suspense fallback={<div className="stage">Loading 3D view…</div>}><Phone project={project} exploded={exploded} fontsReady={fontsReady} /></Suspense>
              : <div className="stage" />}
            <button className="go" aria-pressed={exploded} onClick={() => setExploded(!exploded)}>
              {exploded ? 'Close layers' : 'Show app layers'}
            </button>
            <p className="note">Drag to rotate. Screens are illustrations, not app captures.</p>
          </div>
                
          
          <div key={project.id} className="detail" aria-live="polite">
            <h3>{project.name}</h3>
            <ul className="list">{project.points.map((t) => <li key={t}>{t}</li>)}</ul>
            {project.links?.length > 0 && <p>{project.links.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noreferrer">{label} </a>)}</p>}
            {project.note && <p className="note">{project.note}</p>}
            <ul className="tags">{project.stack.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>

      <section id="skills" className="wrap">
        <h2>My Skills</h2>
        <dl className="tools">
          {skills.map(([k, v]) => (
            <div key={k} onPointerMove={tilt} onPointerLeave={flat}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </section>

      <section id="journey" className="wrap">
        <h2>Education & My journey</h2>
        <ol className="path">
          {JOURNEY.map(([when, what, where]) => <li key={when}><b>{when}</b><h3>{what}</h3><p>{where}</p></li>)}
        </ol>
      </section>

      <section id="contact" className="wrap end">
        <h2>Let’s build your app</h2>
        <div className="reach">
          {[[profile.email, 'mailto:' + profile.email], [profile.phone, 'tel:' + profile.phone.replace(/\s/g, '')]].map(([v, href]) => (
            <div key={v}><a href={href}>{v}</a><button onClick={() => copy(v)}>{copied === v ? 'Copied' : copied === 'failed:' + v ? 'Select and copy' : 'Copy'}</button></div>
          ))}
        </div>
        <p><a href={profile.github}>GitHub</a> <a href={profile.linkedin}>LinkedIn</a></p>
        <div className="sign" aria-hidden="true">{profile.name}</div>
      </section>

      <a className={current === 'home' ? 'up' : 'up show-up'} href="#home" aria-label="Back to top">↑</a>
    </div>
  )
}