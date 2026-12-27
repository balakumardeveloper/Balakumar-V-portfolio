// import { useEffect, useState } from 'react'
// import Phone from './Phone.jsx'
// import { profile, projects, layers, skills, experience } from './data.js'

// const PREVIEW = import.meta.env.VITE_PREVIEW === '1'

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
//       <header>
//         <div className="wrap bar">
//           <strong>{profile.name}</strong>
//           <nav>
//             {['work', 'experience', 'skills', 'contact'].map((id) => (
//               <a key={id} href={'#' + id} onClick={go(id)}>{id[0].toUpperCase() + id.slice(1)}</a>
//             ))}
//             <button className="btn ghost" onClick={toggleTheme}>Theme</button>
//           </nav>
//         </div>
//       </header>

//       <main>
//         <section id="work" className="wrap hero">
//           <div className="intro">
//             <h1>Flutter apps for Android and iOS, built end to end</h1>
//             <p className="lead">I’m {profile.name}, a {profile.role} in {profile.location}. I have 3+ years with Flutter and 4+ in software, including Node.js and MySQL backends.</p>
//             <div className="tabs" role="group" aria-label="Choose a project">
//               {projects.map((p, i) => (
//                 <button key={p.id} aria-pressed={i === active} style={{ '--c': p.color }} onClick={() => setActive(i)}>
//                   <b>{p.name}</b><span>{p.kind}</span>
//                 </button>
//               ))}
//             </div>
//           </div>

//           <div className="device">
//             <Phone project={project} exploded={exploded} fontsReady={fontsReady} />
//             <button className="btn" aria-pressed={exploded} onClick={() => setExploded(!exploded)}>
//               {exploded ? 'Close layers' : 'Show app layers'}
//             </button>
//             <p className="note">Drag to rotate. Screens are illustrations, not app captures.</p>
//           </div>

//           <article className="detail" aria-live="polite">
//             {exploded ? (
//               <>
//                 <h2>How the layers fit</h2>
//                 <dl>{layers.map((l) => (<div key={l.name}><dt>{l.name}</dt><dd>{l.text}</dd></div>))}</dl>
//               </>
//             ) : (
//               <>
//                 <h2>{project.name}</h2>
//                 <ul className="points">{project.points.map((t) => <li key={t}>{t}</li>)}</ul>
//                 <ul className="chips">{project.stack.map((t) => <li key={t}>{t}</li>)}</ul>
//               </>
//             )}
//           </article>
//         </section>

//         <section id="experience" className="band">
//           <div className="wrap split">
//             <div>
//               <h2>Experience</h2>
//               <h3>{experience.role}</h3>
//               <p>{experience.company}<br />{experience.period}</p>
//               <p className="stat"><b>20%</b> reduction in app load times</p>
//               <h3>Education</h3>
//               <p>BCA, Mannar Thirumalai Naicker College, 2016 to 2019</p>
//               <p>Introduction to Flutter, Simplilearn, 2022</p>
//             </div>
//             <ul className="points">{experience.points.map((t) => <li key={t}>{t}</li>)}</ul>
//           </div>
//         </section>

//         <section id="skills" className="wrap block">
//           <h2>Skills</h2>
//           <dl className="skills">{skills.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
//         </section>

//         <section id="contact" className="contact">
//           <div className="wrap split">
//             <div>
//               <h2>Let’s talk about your app</h2>
//               <p>Email or call, or find my code on GitHub.</p>
//               <p className="links">
//                 <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
//                 <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
//                 {!PREVIEW && <a href="./Balakumar_V_Resume.pdf" download>Download resume</a>}
//               </p>
//             </div>
//             <ul className="copy">
//               <CopyRow label="Email" value={profile.email} href={'mailto:' + profile.email} />
//               <CopyRow label="Phone" value={profile.phone} href={'tel:' + profile.phone.replace(/\s/g, '')} />
//             </ul>
//           </div>
//         </section>
//       </main>
//     </>
//   )
// }
import { useCallback, useEffect, useState } from 'react'
import Phone from './Phone.jsx'
import { profile, projects, layers, skills, experience } from './data.js'

const PREVIEW = import.meta.env.VITE_PREVIEW === '1'

const GREETING = 'Hello, and Welcome!...'   // change the intro text here
const SPLASH_MS = 5000  // how long the blur screen stays

function Splash({ onDone }) {
  const [count, setCount] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    let typed = 0, typing
    // wait a moment, then type one letter at a time
    const start = setTimeout(() => {
      typing = setInterval(() => {
        setCount(++typed)
        if (typed >= GREETING.length) clearInterval(typing)
      }, 150)
    }, 250)
    const fade = setTimeout(() => setLeaving(true), SPLASH_MS - 500)
    const done = setTimeout(onDone, SPLASH_MS)
    return () => { clearTimeout(start); clearInterval(typing); clearTimeout(fade); clearTimeout(done) }
  }, [onDone])

  return (
    <div className={leaving ? 'splash leaving' : 'splash'} role="status" aria-label={GREETING}>
      <p aria-hidden="true">{GREETING.slice(0, count)}<span className="caret" /></p>
    </div>
  )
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
  const project = projects[active]
  const [loading, setLoading] = useState(true)
  const finishLoading = useCallback(() => setLoading(false), [])

  // stop the page scrolling behind the blur screen
  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : ''
  }, [loading])

  useEffect(() => { document.fonts?.ready.then(() => setFontsReady(true)) }, [])
  useEffect(() => { if (theme) document.documentElement.dataset.theme = theme }, [theme])
  const toggleTheme = () => {
    const now = document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    setTheme(now === 'dark' ? 'light' : 'dark')
  }
  const go = (id) => (e) => { e.preventDefault(); document.getElementById(id).scrollIntoView({ behavior: 'smooth' }) }

  return (
    <>
      {loading && <Splash onDone={finishLoading} />}
      <div inert={loading}>
        <header>
          <div className="wrap bar">
            <strong>{profile.name}</strong>
            <nav>
              {['work', 'experience', 'skills', 'contact'].map((id) => (
                <a key={id} href={'#' + id} onClick={go(id)}>{id[0].toUpperCase() + id.slice(1)}</a>
              ))}
              <button className="btn ghost" onClick={toggleTheme}>Theme</button>
            </nav>
          </div>
        </header>

        <main>
          <section id="work" className="wrap hero">
            <div className="intro">
              <h1>Flutter apps for Android and iOS, built end to end</h1>
              <p className="lead">I’m {profile.name}, a {profile.role} in {profile.location}. I have 3+ years with Flutter and 4+ in software, including Node.js and MySQL backends.</p>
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

          <section id="experience" className="band">
            <div className="wrap split">
              <div>
                <h2>Experience</h2>
                <h3>{experience.role}</h3>
                <p>{experience.company}<br />{experience.period}</p>
                <p className="stat"><b>20%</b> reduction in app load times</p>
                <h3>Education</h3>
                <p>BCA, Mannar Thirumalai Naicker College, 2016 to 2019</p>
                <p>Introduction to Flutter, Simplilearn, 2022</p>
              </div>
              <ul className="points">{experience.points.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </section>

          <section id="skills" className="wrap block">
            <h2>Skills</h2>
            <dl className="skills">{skills.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}</dl>
          </section>

          <section id="contact" className="contact">
            <div className="wrap split">
              <div>
                <h2>Let’s talk about your app</h2>
                <p>Email or call, or find my code on GitHub.</p>
                <p className="links">
                  <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
                  {!PREVIEW && <a href="./Balakumar_V_Resume.pdf" download>Download resume</a>}
                </p>
              </div>
              <ul className="copy">
                <CopyRow label="Email" value={profile.email} href={'mailto:' + profile.email} />
                <CopyRow label="Phone" value={profile.phone} href={'tel:' + profile.phone.replace(/\s/g, '')} />
              </ul>
            </div>
          </section>
        </main>
      </div>
    </>
  )
}
