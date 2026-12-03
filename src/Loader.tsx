import { useEffect, useState } from 'react'

const DURATION = 3800 // milliseconds from 0 to 100

function grid(cols: number, rows: number, x0: number, y0: number, dx: number, dy: number, w: number, h: number) {
  const out: [number, number, number, number][] = []
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push([x0 + c * dx, y0 + r * dy, w, h])
  return out
}

const WINDOWS = [
  ...grid(3, 6, 68, 82, 24, 24, 14, 12),
  ...grid(2, 3, 26, 162, 16, 22, 8, 10),
  ...grid(2, 2, 148, 190, 16, 20, 8, 10),
]

function Shape({ filled }: { filled: boolean }) {
  const body = filled ? { fill: '#f97316' } : { fill: 'none', stroke: 'rgba(255,255,255,0.3)', strokeWidth: 1 }
  const win = filled ? { fill: '#1c1917' } : { fill: 'none', stroke: 'rgba(255,255,255,0.2)', strokeWidth: 0.8 }
  return (
    <g>
      <rect x="60" y="70" width="80" height="160" {...body} />
      <rect x="20" y="150" width="40" height="80" {...body} />
      <rect x="140" y="180" width="40" height="50" {...body} />
      <rect x="96" y="20" width="8" height="50" {...body} />
      <rect x="56" y="20" width="104" height="6" {...body} />
      <rect x="56" y="26" width="12" height="10" {...body} />
      <rect x="145" y="26" width="1.5" height="26" {...body} />
      <rect x="140" y="52" width="11" height="6" {...body} />
      {WINDOWS.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} {...win} />
      ))}
    </g>
  )
}

export default function Loader() {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const [logoMissing, setLogoMissing] = useState(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const total = reduce ? 1200 : DURATION
    const start = performance.now()
    const timers: number[] = []
    let raf = 0
    const tick = (now: number) => {
      const t = Math.min((now - start) / total, 1)
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2
      setProgress(Math.round(eased * 100))
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        timers.push(window.setTimeout(() => setLeaving(true), 500))
        timers.push(window.setTimeout(() => setGone(true), 1300))
      }
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = gone ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [gone])

  if (gone) return null

  const top = 230 - (210 * progress) / 100

  return (
    <div
      role="status"
      aria-label={`Loading ${progress}%`}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-transform duration-700 ease-in-out ${leaving ? '-translate-y-full' : ''}`}
      style={{ background: 'linear-gradient(180deg, #0c0a09 45%, #7c2d12 100%)' }}
    >
      {!logoMissing ? (
        <img src="/logo.png" alt="JE Power Construction" onError={() => setLogoMissing(true)} className="mb-6 h-16 w-auto" />
      ) : (
        <span className="mb-6 grid h-16 w-16 place-items-center rounded-sm bg-orange-500 font-display text-4xl font-extrabold text-white">
          JE
        </span>
      )}

      <svg viewBox="0 0 200 240" className="h-56 w-auto" aria-hidden="true">
        <defs>
          <clipPath id="built">
            <rect x="0" y={top} width="200" height={240 - top} />
          </clipPath>
        </defs>
        <Shape filled={false} />
        <g clipPath="url(#built)">
          <Shape filled />
        </g>
        <line x1="0" y1="230" x2="200" y2="230" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
        <g clipPath="url(#built)">
          <Worker x={38} y={151} begin={0.2} />
          <Worker x={162} y={180} flip begin={0.5} />
          <Worker x={106} y={72} begin={0.1} />
          <Worker x={126} y={72} flip begin={0.4} />
        </g>
        <Worker x={10} y={230} begin={0.3} />
        <Walker />
      </svg>

      <p className="mt-6 px-6 text-center text-sm text-stone-300">We build with passion, power and integrity.</p>

      <div className="absolute bottom-6 right-6 flex items-center gap-3 text-white">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/20 border-t-orange-500 motion-reduce:animate-none" />
        <span className="font-display text-3xl font-bold tabular-nums">{progress}%</span>
      </div>
    </div>
  )
}



const STILL = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Worker({ x, y, flip = false, begin = 0, carry = false }: { x: number; y: number; flip?: boolean; begin?: number; carry?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1.2 : 1.2} 1.2)`}>
      <line x1="-1.5" y1="-5" x2="-2.3" y2="0" stroke="#e7e5e4" strokeWidth="1.7" strokeLinecap="round" />
      <line x1="1.5" y1="-5" x2="2.3" y2="0" stroke="#e7e5e4" strokeWidth="1.7" strokeLinecap="round" />
      <rect x="-2.7" y="-11.2" width="5.4" height="6.6" rx="1.5" fill="#fafaf9" stroke="#0c0a09" strokeWidth="0.7" />
      <circle cx="0" cy="-13.6" r="1.9" fill="#f5c9a0" stroke="#0c0a09" strokeWidth="0.5" />
      <path d="M-2.5 -14a2.5 2.5 0 0 1 5 0z" fill="#facc15" stroke="#0c0a09" strokeWidth="0.5" />
      <g transform="translate(2.2 -10)">
        <g>
          {!STILL && !carry && (
            <animateTransform attributeName="transform" type="rotate" values="-60;25;-60" dur="0.8s" begin={`${begin}s`} repeatCount="indefinite" />
          )}
          <line x1="0" y1="0" x2="4.2" y2="0" stroke="#fafaf9" strokeWidth="1.6" strokeLinecap="round" />
          {carry ? (
            <rect x="-1" y="-2.6" width="9" height="1.4" fill="#a16207" />
          ) : (
            <rect x="3.6" y="-2" width="2.6" height="1.6" fill="#a8a29e" stroke="#0c0a09" strokeWidth="0.4" />
          )}
        </g>
      </g>
    </g>
  )
}

function Walker() {
  return (
    <g transform={STILL ? 'translate(100 230)' : undefined}>
      {!STILL && <animateTransform attributeName="transform" type="translate" values="34 230;166 230;34 230" dur="12s" repeatCount="indefinite" />}
      <g>
        {!STILL && <animateTransform attributeName="transform" type="scale" values="1 1;-1 1" keyTimes="0;0.5" calcMode="discrete" dur="12s" repeatCount="indefinite" />}
        <Worker x={0} y={0} carry />
      </g>
    </g>
  )
}