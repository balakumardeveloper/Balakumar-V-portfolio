// import { useCallback, useEffect, useState } from 'react'
// import Phone from './Phone.jsx'
// import { profile, projects, layers, skills, experience } from './data.js'
// import profileImage from '../assets/balakumar_v.png'

// const PREVIEW = import.meta.env.VITE_PREVIEW === '1'

// const GREETING = 'Hello, and Welcome!...'   // change the intro text here
// const SPLASH_MS = 5000  // how long the blur screen stays

// function Splash({ onDone }) {
//   const [count, setCount] = useState(0)
//   const [leaving, setLeaving] = useState(false)

//   useEffect(() => {
//     let typed = 0, typing
//     // wait a moment, then type one letter at a time
//     const start = setTimeout(() => {
//       typing = setInterval(() => {
//         setCount(++typed)
//         if (typed >= GREETING.length) clearInterval(typing)
//       }, 150)
//     }, 250)
//     const fade = setTimeout(() => setLeaving(true), SPLASH_MS - 500)
//     const done = setTimeout(onDone, SPLASH_MS)
//     return () => { clearTimeout(start); clearInterval(typing); clearTimeout(fade); clearTimeout(done) }
//   }, [onDone])

//   return (
//     <div className={leaving ? 'splash leaving' : 'splash'} role="status" aria-label={GREETING}>
//       <p aria-hidden="true">{GREETING.slice(0, count)}<span className="caret" /></p>
//     </div>
//   )
// }

// function CopyRow({ label, value, href }) {
//   const [state, setState] = useState('Copy')
//   const copy = async () => {
//     try { await navigator.clipboard.writeText(value); setState('Copied') }
//     catch { setState('Select and copy') }
//     setTimeout(() => setState('Copy'), 2000)
//   }
//   return (
//     <li>
//       <span><small>{label}</small><a href={href}>{value}</a></span>
//       <button className="btn ghost" onClick={copy}>{state}</button>
//     </li>
//   )
// }

// export default function App() {
//   const [active, setActive] = useState(0)
//   const [exploded, setExploded] = useState(false)
//   const [theme, setTheme] = useState(null)
//   const [fontsReady, setFontsReady] = useState(false)
//   const project = projects[active]
//   const [loading, setLoading] = useState(true)
//   const finishLoading = useCallback(() => setLoading(false), [])

//   // stop the page scrolling behind the blur screen
//   useEffect(() => {
//     document.documentElement.style.overflow = loading ? 'hidden' : ''
//   }, [loading])

//   useEffect(() => { document.fonts?.ready.then(() => setFontsReady(true)) }, [])
//   useEffect(() => { if (theme) document.documentElement.dataset.theme = theme }, [theme])
//   const toggleTheme = () => {
//     const now = document.documentElement.dataset.theme ||
//       (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
//     setTheme(now === 'dark' ? 'light' : 'dark')
//   }
//   const go = (id) => (e) => { e.preventDefault(); document.getElementById(id).scrollIntoView({ behavior: 'smooth' }) }

//   return (
//     <>
//       {loading && <Splash onDone={finishLoading} />}
//       <div inert={loading}>
//         <header>
//           <div className="wrap bar">
//             <strong>{profile.name}</strong>
//             <nav>
//               {['work', 'experience', 'skills', 'contact'].map((id) => (
//                 <a key={id} href={'#' + id} onClick={go(id)}>{id[0].toUpperCase() + id.slice(1)}</a>
//               ))}
//               <button className="btn ghost" onClick={toggleTheme}>Theme</button>
//             </nav>
//           </div>
//         </header>

//         <main>
//           <section id="home" className="wrap banner">
//             <h1>Hi, I’m {profile.name}.<br />I build mobile apps.</h1>
//             <img src={profileImage} alt={profile.name} />
//           </section>
          // <section id="work" className="wrap hero">
          //   <div className="intro">
          //     <h1>Flutter apps for Android and iOS, built end to end</h1>
          //     <p className="lead">I’m {profile.name}, a {profile.role} in {profile.location}. I have 3+ years with Flutter and 4+ in software, including Node.js and MySQL backends.</p>
          //     <div className="tabs" role="group" aria-label="Choose a project">
          //       {projects.map((p, i) => (
          //         <button key={p.id} aria-pressed={i === active} style={{ '--c': p.color }} onClick={() => setActive(i)}>
          //           <b>{p.name}</b><span>{p.kind}</span>
          //         </button>
          //       ))}
          //     </div>
          //   </div>

          //   <div className="device">
          //     <Phone project={project} exploded={exploded} fontsReady={fontsReady} />
          //     <button className="btn" aria-pressed={exploded} onClick={() => setExploded(!exploded)}>
          //       {exploded ? 'Close layers' : 'Show app layers'}
          //     </button>
          //     <p className="note">Drag to rotate. Screens are illustrations, not app captures.</p>
          //   </div>

          //   <article className="detail" aria-live="polite">
          //     {exploded ? (
          //       <>
          //         <h2>How the layers fit</h2>
          //         <dl>{layers.map((l) => (<div key={l.name}><dt>{l.name}</dt><dd>{l.text}</dd></div>))}</dl>
          //       </>
          //     ) : (
          //       <>
          //         <h2>{project.name}</h2>
          //         <ul className="points">{project.points.map((t) => <li key={t}>{t}</li>)}</ul>
          //         <ul className="chips">{project.stack.map((t) => <li key={t}>{t}</li>)}</ul>
          //       </>
          //     )}
          //   </article>
          // </section>

//           <section id="experience" className="band">
//             <div className="wrap split">
//               <div>
//                 <h2>Experience</h2>
//                 <h3>{experience.role}</h3>
//                 <p>{experience.company}<br />{experience.period}</p>
//                 <p className="stat"><b>20%</b> reduction in app load times</p>
//                 <h3>Education</h3>
//                 <p>BCA, Mannar Thirumalai Naicker College, 2016 to 2019</p>
//                 <p>Introduction to Flutter, Simplilearn, 2022</p>
//               </div>
//               <ul className="points">{experience.points.map((t) => <li key={t}>{t}</li>)}</ul>
//             </div>
//           </section>

//           <section id="skills" className="wrap block">
//             <h2>Skills</h2>
//             <dl className="skills">{skills.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
//           </section>

//           <section id="contact" className="contact">
//             <div className="wrap split">
//               <div>
//                 <h2>Let’s talk about your app</h2>
//                 <p>Email or call, or find my code on GitHub.</p>
//                 <p className="links">
//                   <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
//                   <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
//                   {!PREVIEW && <a href="./Balakumar_V_Resume.pdf" download>Download resume</a>}
//                 </p>
//               </div>
//               <ul className="copy">
//                 <CopyRow label="Email" value={profile.email} href={'mailto:' + profile.email} />
//                 <CopyRow label="Phone" value={profile.phone} href={'tel:' + profile.phone.replace(/\s/g, '')} />
//               </ul>
//             </div>
//           </section>
//         </main>
//       </div>
//     </>
//   )
// }
import { useCallback, useEffect, useState, useRef } from 'react'
import Phone from './Phone.jsx'
import { profile, projects, layers, skills, experience } from './data.js'
import profileImage from '../assets/balakumar_v.png'
import './pro.css'

const PREVIEW = import.meta.env.VITE_PREVIEW === '1'
const GREETING = 'Hello, and welcome!'
const SPLASH_MS = 2200 // short, so recruiters reach your work quickly
const NAV = ['home', 'work', 'experience', 'skills', 'contact']
const STATS = [['3+', 'years with Flutter'], ['4+', 'years in software'], ['20%', 'faster app load times']]

function Splash({ onDone }) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    const typing = setInterval(() => setCount((c) => Math.min(c + 1, GREETING.length)), 70)
    const done = setTimeout(onDone, SPLASH_MS)
    return () => { clearInterval(typing); clearTimeout(done) }
  }, [onDone])
  return (
    <div className="splash" role="status" aria-label={GREETING}>
      <p aria-hidden="true">{GREETING.slice(0, count)}<span className="caret" /></p>
    </div>
  )
}

function CountUp({ value, start }) {
  const end = parseInt(value, 10)
  const suffix = value.replace(String(end), '')
  const ref = useRef(null)
  const [num, setNum] = useState(0)

  useEffect(() => {
    if (!start) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setNum(end); return }
    let frame
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      let first
      const tick = (time) => {
        first ??= time
        const progress = Math.min((time - first) / 1500, 1)
        setNum(Math.round(end * (1 - (1 - progress) ** 3)))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    })
    observer.observe(ref.current)
    return () => { observer.disconnect(); cancelAnimationFrame(frame) }
  }, [start, end])

  return <b ref={ref}>{num}{suffix}</b>
}

function CopyRow({ label, value, href }) {
  const [state, setState] = useState('Copy')
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setState('Copied') }
    catch { setState('Select and copy') }
    setTimeout(() => setState('Copy'), 2000)
  }
  return (
    <li>
      <span><small>{label}</small><a href={href}>{value}</a></span>
      <button className="btn ghost" onClick={copy}>{state}</button>
    </li>
  )
}

export default function App() {
  const [active, setActive] = useState(0)
  const [exploded, setExploded] = useState(false)
  const [theme, setTheme] = useState(null)
  const [fontsReady, setFontsReady] = useState(false)
  const [loading, setLoading] = useState(true)
  const [current, setCurrent] = useState('home')
  const finishLoading = useCallback(() => setLoading(false), [])
  const project = projects[active]

  useEffect(() => { document.documentElement.style.overflow = loading ? 'hidden' : '' }, [loading])
  useEffect(() => { document.fonts?.ready.then(() => setFontsReady(true)) }, [])
  useEffect(() => { if (theme) document.documentElement.dataset.theme = theme }, [theme])

  // reveal sections on scroll and highlight the current menu item
  useEffect(() => {
    const reveal = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); reveal.unobserve(e.target) }
    }), { threshold: 0.12 })
    const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) setCurrent(e.target.id)
    }), { rootMargin: '-45% 0px -50% 0px' })
    document.querySelectorAll('[data-reveal]').forEach((el) => { el.classList.add('reveal'); reveal.observe(el) })
    NAV.forEach((id) => spy.observe(document.getElementById(id)))
    return () => { reveal.disconnect(); spy.disconnect() }
  }, [])

  const toggleTheme = () => {
    const now = document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    setTheme(now === 'dark' ? 'light' : 'dark')
  }
  const go = (id) => (e) => { e.preventDefault(); document.getElementById(id).scrollIntoView({ behavior: 'smooth' }) }

  return (
    <>
      {loading && <Splash onDone={finishLoading} />}
      <div inert={loading} className={loading ? 'site' : 'site ready'}>
        <header>
          <div className="wrap bar">
            <strong>{profile.name}</strong>
            <nav>
              {NAV.map((id) => (
                <a key={id} href={'#' + id} onClick={go(id)} aria-current={current === id ? 'true' : undefined}>
                  {id[0].toUpperCase() + id.slice(1)}
                </a>
              ))}
              <button className="btn ghost" onClick={toggleTheme}>Theme</button>
            </nav>
          </div>
        </header>

        <main>
          <section id="home" className="wrap banner">
            <div className="banner-text">
              <h1>I’m {profile.name}. <br></br>I build mobile apps.</h1>
              <p>{profile.role} in {profile.location}, delivering Android and iOS apps from idea to release.</p>
              <div className="cta">
                <a className="btn" href="#work" onClick={go('work')}>View my work</a>
                {!PREVIEW && <a className="btn ghost" href="./Balakumar_V_Resume.pdf" download>Download resume</a>}
              </div>
              <ul className="stats">
                {STATS.map(([n, t]) => (
                  <li key={t}><CountUp value={n} start={!loading} />{t}</li>
                ))}
              </ul>
            </div>
            <div className="portrait"><img src={profileImage} alt={profile.name} /></div>
          </section>

          <section id="work" className="wrap hero" data-reveal>
            <div className="intro">
              <h2>Flutter apps for Android and iOS, built end to end</h2>
              <p className="lead">I have 3+ years with Flutter and 4+ in software, including Node.js and MySQL backends.</p>
              <div className="tabs" role="group" aria-label="Choose a project">
                {projects.map((p, i) => (
                  <button key={p.id} aria-pressed={i === active} style={{ '--c': p.color }} onClick={() => setActive(i)}>
                    <b>{p.name}</b><span>{p.kind}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="device">
              <Phone project={project} exploded={exploded} fontsReady={fontsReady} />
              <button className="btn" aria-pressed={exploded} onClick={() => setExploded(!exploded)}>
                {exploded ? 'Close layers' : 'Show app layers'}
              </button>
              <p className="note">Drag to rotate. Screens are illustrations, not app captures.</p>
            </div>
            <article className="detail" aria-live="polite">
              {exploded ? (
                <>
                  <h2>How the layers fit</h2>
                  <dl>{layers.map((l) => (<div key={l.name}><dt>{l.name}</dt><dd>{l.text}</dd></div>))}</dl>
                </>
              ) : (
                <>
                  <h2>{project.name}</h2>
                  <ul className="points">{project.points.map((t) => <li key={t}>{t}</li>)}</ul>
                  <ul className="chips">{project.stack.map((t) => <li key={t}>{t}</li>)}</ul>
                </>
              )}
            </article>
          </section>

          {/* <section id="experience" className="band" data-reveal>
            <div className="wrap split">
              <div>
                <h2>Experience</h2>
                <h3>{experience.role}</h3>
                <p>{experience.company}<br />{experience.period}</p>
                <h3>Education</h3>
                <p>BCA, Mannar Thirumalai Naicker College, 2016 to 2019</p>
                <p>Introduction to Flutter, Simplilearn, 2022</p>
              </div>
              <ul className="points">{experience.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </section> */}
          <section id="experience" className="band" data-reveal>
  <div className="wrap">
    <h2>Experience</h2>

    <article className="job">
      <header className="job-head">
        <div>
          <h3>{experience.role}</h3>
          <p>{experience.company}</p>
        </div>
        <span className="job-period">{experience.period}</span>
      </header>
      <ul className="job-points">
        {experience.points.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </article>

    <h3 className="edu-title">Education</h3>
    <ul className="edu">
      <li>
        <b>BCA</b>
        <span>Mannar Thirumalai Naicker College</span>
        <small>2016 to 2019</small>
      </li>
      <li>
        <b>Introduction to Flutter</b>
        <span>Simplilearn</span>
        <small>2022</small>
      </li>
    </ul>
  </div>
</section>

          <section id="skills" className="wrap block" data-reveal>
            <h2>Skills</h2>
            <dl className="skills">{skills.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
           <div className="wrap">
            <br></br>
            <br></br>
            <br></br>
    <div id="contact" className="talk">
      <div className="talk-intro">
        <h2>Let’s see about me</h2>
        <p>Email or call, or find my code on GitHub.</p>
        <div className="links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
      <ul className="copy">
        <CopyRow label="Email" value={profile.email} href={'mailto:' + profile.email} />
        <CopyRow label="Phone" value={profile.phone} href={'tel:' + profile.phone.replace(/\s/g, '')} />
      </ul>
    </div>
  </div>
          </section>

          {/* <section id="contact" className="contact" data-reveal>
            <div className="wrap split">
              <div>
                <h2>Let’s talk about your app</h2>
                <p>Email or call, or find my code on GitHub.</p>
                <p className="links">
                  <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                </p>
              </div>
              <ul className="copy">
                <CopyRow label="Email" value={profile.email} href={'mailto:' + profile.email} />
                <CopyRow label="Phone" value={profile.phone} href={'tel:' + profile.phone.replace(/\s/g, '')} />
              </ul>
            </div>
          </section> */}

          {/* <section id="contact" className="contact" data-reveal>
 
</section> */}
        </main>
      </div>
    </>
  )
}