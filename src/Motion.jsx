import { useEffect } from 'react'
import './Motion.css'

const TAGS = [['Flutter', '#54c5f8'], ['Dart', '#ffb547'], ['Firebase', '#ff6f91'], ['REST API', '#7ee08a']]
const BUILD = '.pf h2, .pf .list li, .pf .card, .pf .show .device, .pf .show h3, .pf .tags, .pf .tools>div, .pf .path li, .pf .reach div'

export default function Motion() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.querySelector('.pf')
    const timers = []
    let frame

    // giant word appears letter by letter
    const giant = root.querySelector('.giant')
    if (!giant.children.length) {
      giant.innerHTML = [...giant.textContent].map((c, i) => `<i style="--i:${i}">${c}</i>`).join('')
    }

    // on scroll: each block appears as a dashed draft frame, then fills in
    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach(({ target }, i) => {
        seen.unobserve(target)
        timers.push(setTimeout(() => target.classList.add('draft'), i * 110))
        timers.push(setTimeout(() => target.classList.add('done'), i * 110 + 450))
        timers.push(setTimeout(() => target.classList.remove('build', 'draft', 'done'), i * 110 + 1200))
      })
    }, { rootMargin: '0px 0px -5% 0px' })
    root.querySelectorAll(BUILD).forEach((el) => { el.classList.add('build'); seen.observe(el) })

    // cursor and magnetic buttons
    const mouse = { x: innerWidth / 2, y: innerHeight / 2 }
    const ring = root.querySelector('.cursor')
    let rx = mouse.x, ry = mouse.y, magnet
    const move = (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY
      root.style.setProperty('--mx', e.clientX + 'px')
      root.style.setProperty('--my', e.clientY + 'px')
      ring.classList.toggle('big', !!e.target.closest('a, button'))
      const next = e.target.closest('.go, .reach button')
      if (magnet && magnet !== next) magnet.style.translate = ''
      magnet = next
      if (magnet) {
        const r = magnet.getBoundingClientRect()
        magnet.style.translate = `${(mouse.x - r.x - r.width / 2) * 0.25}px ${(mouse.y - r.y - r.height / 2) * 0.35}px`
      }
    }

    const path = root.querySelector('.path')
    const loop = () => {
      rx += (mouse.x - rx) * 0.18; ry += (mouse.y - ry) * 0.18
      ring.style.transform = `translate(${rx}px, ${ry}px)`
      root.style.setProperty('--sy', scrollY)
      root.style.setProperty('--prog', scrollY / (document.body.scrollHeight - innerHeight || 1))
      root.style.setProperty('--draw', Math.max(0, Math.min(1, (innerHeight * 0.9 - path.getBoundingClientRect().top) / (innerHeight * 0.5))))
      frame = requestAnimationFrame(loop)
    }
    addEventListener('pointermove', move)
    frame = requestAnimationFrame(loop)
    return () => {
      removeEventListener('pointermove', move); cancelAnimationFrame(frame)
      seen.disconnect(); timers.forEach(clearTimeout)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div className="progress" />
      <div className="glow" />
      <div className="cursor" />
      {TAGS.map(([name, color], i) => (
        <div key={name} className={'ghost g' + i} style={{ '--t': color }}><span>{name}</span></div>
      ))}
    </div>
  )
}