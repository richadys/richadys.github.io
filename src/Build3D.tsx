import { useEffect, useRef, useState } from 'react'

declare global {
  interface Window { THREE?: any }
}

const SRC = 'https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js'
const STEPS = ['Foundation', 'Structure', 'Walls and windows', 'Finishing']

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v))
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))
const ease = (t: number) => 1 - Math.pow(1 - t, 3)

function loadThree(): Promise<any> {
  if (window.THREE) return Promise.resolve(window.THREE)
  return new Promise((res, rej) => {
    const s = document.createElement('script')
    s.src = SRC
    s.onload = () => res(window.THREE)
    s.onerror = rej
    document.head.appendChild(s)
  })
}

export function Build3D() {
  const box = useRef<HTMLElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const [pct, setPct] = useState(0)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let raf = 0
    let dead = false
    let target = 0
    let cur = 0
    let cleanup = () => {}
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const read = () => {
      if (!box.current) return
      const r = box.current.getBoundingClientRect()
      target = reduce ? 1 : clamp(-r.top / ((r.height - innerHeight) * 0.85))
    }
    read()
    addEventListener('scroll', read, { passive: true })

    loadThree()
      .then((T) => {
        if (dead || !cv.current) return
        const canvas = cv.current
        let renderer: any
        try {
          renderer = new T.WebGLRenderer({ canvas, antialias: true })
        } catch {
          setFailed(true)
          return
        }
        renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
        const scene = new T.Scene()
        const camera = new T.PerspectiveCamera(40, 1, 0.1, 100)
        const dark = new T.Color('#0c0a09')
        const warm = new T.Color('#7c2d12')
        const bg = new T.Color('#0c0a09')
        scene.background = bg
        scene.fog = new T.Fog('#0c0a09', 14, 32)

        scene.add(new T.AmbientLight(0xffffff, 0.55))
        const sun = new T.DirectionalLight(0xffffff, 1.1)
        sun.position.set(5, 8, 6)
        scene.add(sun)
        const rim = new T.PointLight(0xf97316, 1, 30)
        rim.position.set(-6, 3, -4)
        scene.add(rim)

        const ground = new T.Mesh(new T.CylinderGeometry(7, 7, 0.2, 64), new T.MeshStandardMaterial({ color: 0x1c1917 }))
        ground.position.y = -0.1
        scene.add(ground)
        const ring = new T.Mesh(new T.TorusGeometry(7, 0.04, 8, 96), new T.MeshBasicMaterial({ color: 0xf97316 }))
        ring.rotation.x = Math.PI / 2
        scene.add(ring)

        const orange = new T.MeshStandardMaterial({ color: 0xf97316, roughness: 0.6 })
        const white = new T.MeshStandardMaterial({ color: 0xf5f5f4, roughness: 0.7 })
        const glass = new T.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.2, metalness: 0.4 })
        const parts: { g: any; a: number; b: number }[] = []

        const piece = (w: number, h: number, d: number, x: number, y: number, z: number, mat: any, a: number, b: number) => {
          const g = new T.Group()
          g.position.set(x, y, z)
          const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat)
          m.position.y = h / 2
          g.add(m)
          scene.add(g)
          parts.push({ g, a, b })
          return g
        }
        const windows = (g: any, xs: number[], y: number, z: number) =>
          xs.forEach((x) => {
            const w = new T.Mesh(new T.BoxGeometry(0.9, 0.8, 0.06), glass)
            w.position.set(x, y, z)
            g.add(w)
          })

        piece(7, 0.3, 4.6, 0, 0, 0, white, 0, 0.2)
        windows(piece(5, 1.7, 3.6, -0.4, 0.3, 0, orange, 0.2, 0.42), [-1.5, 0, 1.5], 0.9, 1.82)
        windows(piece(5, 1.7, 3.6, -0.4, 2.0, 0, white, 0.42, 0.64), [-1.5, 0, 1.5], 0.9, 1.82)
        windows(piece(2, 1.4, 3, 3, 0.3, 0, orange, 0.3, 0.5), [0], 0.8, 1.52)
        piece(6, 0.25, 4.2, -0.4, 3.7, 0, orange, 0.64, 0.82)
        piece(3, 0.8, 2.4, -1.2, 3.95, 0, white, 0.78, 0.92)

        const fit = () => {
          const w = canvas.clientWidth
          const h = canvas.clientHeight
          renderer.setSize(w, h, false)
          camera.aspect = w / h
          camera.updateProjectionMatrix()
        }
        fit()
        const ro = new ResizeObserver(fit)
        ro.observe(canvas)

        let last = -1
        const tick = () => {
          cur += (target - cur) * 0.08
          const ang = -0.7 + cur * 1.7
          const rad = 11 + Math.max(0, 1.2 - camera.aspect) * 10
          camera.position.set(Math.sin(ang) * rad, 3.2 + cur * 1.8, Math.cos(ang) * rad)
          camera.lookAt(0, 1.8, 0)
          parts.forEach(({ g, a, b }) => {
            const t = ease(seg(cur, a, b))
            g.visible = t > 0.001
            g.scale.set(1, Math.max(t, 0.0001), 1)
          })
          bg.copy(dark).lerp(warm, cur * 0.8)
          scene.fog.color.copy(bg)
          rim.intensity = 0.8 + cur * 1.6
          const p = Math.round(cur * 100)
          if (p !== last) {
            last = p
            setPct(p)
          }
          renderer.render(scene, camera)
          raf = requestAnimationFrame(tick)
        }
        tick()
        cleanup = () => {
          cancelAnimationFrame(raf)
          ro.disconnect()
          renderer.dispose()
        }
      })
      .catch(() => setFailed(true))

    return () => {
      dead = true
      removeEventListener('scroll', read)
      cancelAnimationFrame(raf)
      cleanup()
    }
  }, [])

  const stage = pct < 20 ? 0 : pct < 42 ? 1 : pct < 64 ? 2 : 3

  return (
    <section ref={box} id="build" className="relative h-[190vh] bg-stone-900 px-5">
      <div className="sticky top-20 mx-auto h-[68vh] max-w-5xl overflow-hidden rounded-3xl">
        <canvas ref={cv} className="absolute inset-0 h-full w-full" aria-hidden="true" />
        <p className="sr-only">An animated 3D house that builds itself as you scroll.</p>
        <div className="pointer-events-none relative mx-auto flex h-full max-w-6xl flex-col justify-between px-6 py-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-orange-400">Watch it take shape</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold text-white sm:text-5xl">{pct >= 100 ? 'Finished' : STEPS[stage]}</h2>
            <p className="mt-3 max-w-xs text-stone-300">Keep scrolling and watch the house go up.</p>
          </div>
          <div className="flex items-end gap-6">
            <div className="h-1 flex-1 overflow-hidden rounded-full bg-white/20">
              <div className="h-full bg-orange-500" style={{ width: `${pct}%` }} />
            </div>
            <span className="font-display text-5xl font-bold tabular-nums text-white">{pct}%</span>
          </div>
        </div>
        {failed && (
          <p className="absolute inset-0 grid place-items-center px-6 text-center text-stone-300">
            The 3D view could not load. Check your internet connection and refresh.
          </p>
        )}
      </div>
    </section>
  )
}
