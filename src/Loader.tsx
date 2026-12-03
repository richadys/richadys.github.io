import { useEffect, useState } from 'react'

const DURATION = 5000 // milliseconds from 0 to 100

// Edit these: the three photos shown in order, from empty site to finished house
const STAGES = [
  { img: '/images/construction-1.jpg', label: 'Breaking ground' },
  { img: '/images/construction-2.jpg', label: 'Raising the structure' },
  { img: '/images/hero.jpg', label: 'Ready to live in' },
]

export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const [logoMissing, setLogoMissing] = useState(false)
  const [reduce] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  useEffect(() => {
    const total = reduce ? 1200 : DURATION
    const start = performance.now()
    const timers: number[] = []
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min((now - start) / total, 1)
      setProgress(Math.round(t * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        timers.push(window.setTimeout(() => setLeaving(true), 600))
        timers.push(window.setTimeout(() => setGone(true), 1400))
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      timers.forEach((id) => clearTimeout(id))
    }
  }, [reduce])

  useEffect(() => {
    document.body.style.overflow = leaving ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [leaving])

  if (gone) return null

  const stage = progress < 34 ? 0 : progress < 67 ? 1 : 2

  return (
    <div
      role="status"
      aria-label="Loading JE Power Construction"
      className={`fixed inset-0 z-[100] overflow-hidden bg-stone-950 text-white transition-transform duration-700 ease-in-out ${leaving ? '-translate-y-full' : ''}`}
    >
      <div className="absolute inset-0" style={{ transform: `scale(${1 + (reduce ? 0 : progress * 0.0009)})` }}>
        {STAGES.map((s, i) => (
          <img
            key={s.img}
            src={s.img}
            alt=""
            onError={(e) => (e.currentTarget.style.display = 'none')}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${i <= stage ? 'opacity-100' : 'opacity-0'}`}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/30 to-stone-950/40" />

      {!logoMissing && (
        <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-2">
          <img src="/logo.png" alt="JE Power Construction" onError={() => setLogoMissing(true)} className="h-8 w-auto" />
        </div>
      )}

      <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-6xl items-end justify-between gap-6 px-6 pb-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-orange-400">JE Power Construction</p>
          <div className="mt-3 grid">
            {STAGES.map((s, i) => (
              <h2
                key={s.label}
                className={`col-start-1 row-start-1 font-display text-4xl font-extrabold leading-tight transition-opacity duration-700 sm:text-7xl ${i === stage ? 'opacity-100' : 'opacity-0'}`}
              >
                {s.label}
              </h2>
            ))}
          </div>
          <p className="mt-3 max-w-sm text-stone-200">We build with passion, power and integrity.</p>
        </div>
        <span className="font-display text-5xl font-bold tabular-nums sm:text-7xl">{progress}%</span>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20">
        <div className="h-full bg-orange-500" style={{ width: `${progress}%` }} />
      </div>
    </div>
  )
}