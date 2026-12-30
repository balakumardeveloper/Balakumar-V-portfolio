import { useMemo, useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// W and H are layout units. The real pixel size is W * scale by H * scale.
const W = 512, H = 1088
function box(g, x, y, w, h, r, fill) { g.fillStyle = fill; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill() }
function text(g, s, x, y, size, color, weight = 600) {
  g.fillStyle = color; g.font = `${weight} ${size}px "Source Sans 3", system-ui, sans-serif`; g.fillText(s, x, y)
}

// Each layer is drawn on its own canvas so the phone can be pulled apart.
function draw(layer, p, scale, anisotropy) {
  const c = document.createElement('canvas'); c.width = Math.round(W * scale); c.height = Math.round(H * scale)
  const g = c.getContext('2d')
  g.scale(c.width / W, c.height / H) // draw in layout units, rasterise at full resolution
  if (layer === 0) { // interface
    box(g, 0, 0, W, H, 56, '#f6f8fc'); box(g, 0, 0, W, 300, [56, 56, 0, 0], p.color)
    box(g, 186, 22, 140, 38, 19, '#0b1220')
    text(g, p.name, 40, 150, 34, '#ffffffcc'); text(g, p.screen.title, 40, 225, 58, '#fff', 700)
    p.screen.rows.forEach((r, i) => {
      const y = 350 + i * 170
      box(g, 32, y, W - 64, 140, 28, '#fff'); box(g, 60, y + 38, 64, 64, 18, p.color + '26')
      box(g, 80, y + 58, 24, 24, 12, p.color)
      text(g, r, 148, y + 81, 32, '#101a33')
    })
    box(g, 32, 920, W - 64, 104, 52, p.color)
    g.textAlign = 'center'; text(g, p.screen.action, W / 2, 984, 36, '#fff', 700)
  } else {
    const info = [null, ['State', 'Provider · GetX · BLoC'], ['Data', 'REST · Dio · JSON'], ['Services', 'Firebase · Node · MySQL']][layer]
    const tint = [null, '#2f7cf6', '#12a594', '#44506b'][layer]
    box(g, 0, 0, W, H, 56, tint)
    g.strokeStyle = '#ffffff33'; g.lineWidth = 2
    for (let y = 80; y < H; y += 72) { g.beginPath(); g.moveTo(32, y); g.lineTo(W - 32, y); g.stroke() }
    box(g, 32, 40, W - 64, 190, 24, tint)
    text(g, info[0], 48, 122, 66, '#fff', 700); text(g, info[1], 48, 188, 36, '#fff')
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = anisotropy
  return t
}

function Model({ project, exploded, drag, still, fontsReady }) {
  const group = useRef(), layerRefs = useRef([])
  const gl = useThree((state) => state.gl)
  const body = useMemo(() => new RoundedBoxGeometry(2.3, 4.7, 0.24, 12, 0.12), [])
  const textures = useMemo(() => {
    const limit = gl.capabilities.maxTextureSize / H // never exceed what the GPU accepts
    const anisotropy = gl.capabilities.getMaxAnisotropy()
    // The front screen gets the most pixels; the simpler back layers need fewer.
    return [0, 1, 2, 3].map((i) => draw(i, project, Math.min(i === 0 ? 2 : 1.5, limit), anisotropy))
  }, [project, fontsReady, gl])
  useEffect(() => () => textures.forEach((t) => t.dispose()), [textures])

  useFrame(({ clock }, dt) => {
    const k = still ? 1 : 1 - Math.pow(0.001, dt)
    const g = group.current
    const sway = still || drag.current.active ? 0 : Math.sin(clock.elapsedTime * 0.6) * 0.08
    const ry = drag.current.x + sway + (exploded ? -0.75 : -0.28)
    const rx = drag.current.y + (exploded ? 0.12 : 0.04)
    g.rotation.y += (ry - g.rotation.y) * k
    g.rotation.x += (rx - g.rotation.x) * k
    const s = exploded ? 0.72 : 1
    g.scale.setScalar(g.scale.x + (s - g.scale.x) * k)
    layerRefs.current.forEach((m, i) => {
      // closed: stacked inside the body. open: fanned out front to back.
      const z = exploded ? 1.35 - i * 0.7 : 0.126 - i * 0.04
      const y = exploded ? -0.9 + i * 0.6 : 0
      m.position.z += (z - m.position.z) * k
      m.position.y += (y - m.position.y) * k
      m.visible = i === 0 || Math.abs(m.position.z - (0.126 - i * 0.04)) > 0.05
    })
  })

  return (
    <group ref={group}>
      <mesh geometry={body} position={[0, 0, exploded ? -1.5 : 0]}>
        <meshStandardMaterial color="#1b2438" metalness={0.75} roughness={0.32} />
      </mesh>
      {textures.map((t, i) => (
        <mesh key={i} ref={(m) => (layerRefs.current[i] = m)} position={[0, 0, 0.126 - i * 0.04]}>
          <planeGeometry args={[2.14, 4.54]} />
          <meshBasicMaterial map={t} transparent alphaTest={0.05} toneMapped={false} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  )
}

export default function Phone({ project, exploded, fontsReady }) {
  const drag = useRef({ x: 0, y: 0, active: false, px: 0, py: 0 })
  const still = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  const clamp = (v, m) => Math.max(-m, Math.min(m, v))
  const down = (e) => { Object.assign(drag.current, { active: true, px: e.clientX, py: e.clientY }); e.currentTarget.setPointerCapture(e.pointerId) }
  const move = (e) => {
    const d = drag.current; if (!d.active) return
    d.x = clamp(d.x + (e.clientX - d.px) * 0.008, 1.3); d.y = clamp(d.y + (e.clientY - d.py) * 0.005, 0.5)
    d.px = e.clientX; d.py = e.clientY
  }
  const up = () => (drag.current.active = false)
  const key = (e) => {
    if (e.key === 'ArrowLeft') drag.current.x = clamp(drag.current.x - 0.2, 1.3)
    if (e.key === 'ArrowRight') drag.current.x = clamp(drag.current.x + 0.2, 1.3)
  }
  return (
    <div className="stage" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
      onKeyDown={key} tabIndex={0} role="group"
      aria-label={`3D phone showing an illustration of ${project.name}. Drag or use arrow keys to rotate.`}>
      <Canvas camera={{ position: [0, 0, 9], fov: 35 }} dpr={[1, 2]} gl={{ antialias: true, powerPreference: 'high-performance' }}
        fallback={<p>3D view needs WebGL. Project details are listed below.</p>}>
        <ambientLight intensity={1.4} />
        <directionalLight position={[4, 5, 6]} intensity={2.5} />
        <directionalLight position={[-5, -2, 2]} intensity={1.2} color="#4c8dff" />
        <Model project={project} exploded={exploded} drag={drag} still={still} fontsReady={fontsReady} />
      </Canvas>
    </div>
  )
}