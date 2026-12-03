import { useEffect, useRef, useState } from 'react'
import Loader from './Loader'
import { Build3D } from './Build3D'
import { StackedProjects, ContactSection } from './Sections'

const PHONES = ['0302409919', '0242530083']
const NAV = [['About', '#about'], ['Services', '#services'], ['Projects', '#projects'], ['Contact', '#contact']]

const GROUPS = [
  {
    tab: 'Construction',
    text: 'Building and civil works from foundation to finishing, plus renovation and upkeep.',
    imgs: ['/images/construction-1.jpg', '/images/construction-2.jpg'],
    items: ['Building construction', 'Civil and structural engineering', 'Renovation and maintenance', 'General construction works'],
  },
  {
    tab: 'Design and plans',
    text: 'Plans and drawings that turn your idea into something you can see, approve and build.',
    imgs: ['/images/design-1.jpg', '/images/design-2.jpg', '/images/design-3.jpg', '/images/design-4.jpg'],
    items: ['Building plans', 'Architectural drawing', '3D designs'],
  },
  {
    tab: 'Land and property',
    text: 'Survey, document and develop land, and find the right property.',
    imgs: ['/images/land-1.jpg', '/images/land-2.jpg'],
    items: ['Land surveying', 'Land documentation', 'Real estate development', 'Realtor'],
  },
  {
    tab: 'Advice and management',
    text: 'Guidance and hands-on oversight so your project is done right.',
    imgs: ['/images/project-4.jpg'],
    items: ['Consultation', 'Project management', 'Project supervision'],
  },
]
const ALL = GROUPS.flatMap((g) => g.items)

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function Photo({ src, label, className = '' }: { src: string; label: string; className?: string }) {
  const [missing, setMissing] = useState(false)
  if (missing)
    return (
      <div className={`grid place-items-center bg-orange-100 text-sm text-orange-700 ${className}`}>
        <span className="px-3 text-center">Add photo: <code className="font-mono">public{src}</code></span>
      </div>
    )
  return <img src={src} alt={label} onError={() => setMissing(true)} className={`object-cover ${className}`} />
}

function Logo({ light = false }: { light?: boolean }) {
  const [missing, setMissing] = useState(false)
  return (
    <a href="#top" className="flex items-center gap-3">
      {!missing ? (
        <img src="/logo.png" alt="JE Power Construction logo" onError={() => setMissing(true)} className="h-11 w-auto" />
      ) : (
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-500 font-display text-2xl font-extrabold text-white">JE</span>
      )}
      <span className={`font-display text-xl font-bold leading-none ${light ? 'text-white' : 'text-stone-900'}`}>
        JE Power Construction
        <span className="block text-xs font-medium opacity-70">Company Limited</span>
      </span>
    </a>
  )
}

function Pill({ href, children, dark = false }: { href: string; children: string; dark?: boolean }) {
  return (
    <a href={href} className={`group inline-flex items-center gap-3 rounded-full py-2 pl-6 pr-2 font-mono text-sm font-medium uppercase tracking-wide transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${dark ? 'bg-stone-900 text-white hover:bg-stone-700' : 'bg-orange-500 text-white hover:bg-orange-600'}`}>
      {children}
      <span className={`grid h-9 w-9 place-items-center rounded-full transition-transform group-hover:translate-x-0.5 ${dark ? 'bg-orange-500' : 'bg-stone-900'}`} aria-hidden="true">&rarr;</span>
    </a>
  )
}

/** Words start pale and darken as the heading scrolls into view. */
function ScrollText({ text }: { text: string }) {
  const ref = useRef<HTMLHeadingElement>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    if (reduced()) { setP(1); return }
    const on = () => {
      if (!ref.current) return
      const r = ref.current.getBoundingClientRect()
      setP(Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (innerHeight * 0.45))))
    }
    on()
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  const words = text.split(' ')
  return (
    <h2 ref={ref} className="mx-auto max-w-3xl text-center font-display text-4xl font-bold leading-tight text-stone-900 sm:text-6xl">
      {words.map((w, i) => (
        <span key={i} style={{ opacity: 0.2 + 0.8 * Math.min(1, Math.max(0, p * words.length * 1.3 - i)) }}>{w} </span>
      ))}
    </h2>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 bg-stone-100/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Logo />
        <nav className="hidden items-center gap-1 rounded-full bg-white p-1.5 md:flex" aria-label="Main">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} className="rounded-full px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100">{l}</a>
          ))}
          <a href={`tel:${PHONES[0]}`} className="rounded-full bg-orange-500 px-5 py-2 text-sm font-semibold text-white hover:bg-orange-600">Call us</a>
        </nav>
        <button className="rounded-full bg-white px-4 py-2 text-sm font-medium md:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      {open && (
        <nav className="mx-5 mb-3 rounded-3xl bg-white p-3 md:hidden" aria-label="Mobile">
          {NAV.map(([l, h]) => (
            <a key={h} href={h} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-medium hover:bg-stone-100">{l}</a>
          ))}
          <a href={`tel:${PHONES[0]}`} className="mt-2 block rounded-full bg-orange-500 py-3 text-center font-semibold text-white">Call us</a>
        </nav>
      )}
    </header>
  )
}

function Hero() {
  return (
    <>
      <section id="top" className="relative flex min-h-[calc(100svh-4.5rem)] items-end overflow-hidden bg-stone-900">
        <Photo src="/images/homepage.jpg" label="Modern home built by JE Power Construction" className="absolute inset-0 h-full w-full" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(28,25,23,0.9) 0%, rgba(28,25,23,0.5) 40%, rgba(28,25,23,0.05) 75%), linear-gradient(to right, rgba(28,25,23,0.5) 0%, rgba(28,25,23,0) 60%)',
          }}
        />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-12 pt-32 md:pb-16">
          <h1 className="max-w-3xl font-display text-5xl font-extrabold leading-[0.95] text-white sm:text-7xl lg:text-8xl">
            We build with passion, power and integrity.
          </h1>
          <p className="mt-5 max-w-xl text-lg text-stone-200">
            Buildings, civil works, designs and land services across Greater Accra, delivered by JE Power Construction Company Limited.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Pill href="#contact">Request a quote</Pill>
            <a href="#projects" className="rounded-full border border-white/60 px-6 py-3 font-mono text-sm font-medium uppercase tracking-wide text-white hover:bg-white hover:text-stone-900">
              See our work
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-10 pt-3">
        <div className="grid gap-3 md:grid-cols-4">
          <div className="flex flex-col justify-between rounded-3xl bg-white p-6 md:min-h-56">
            <p className="text-sm text-stone-600">What we do</p>
            <div><p className="font-display text-6xl font-bold">{ALL.length}</p><p className="mt-2 text-sm text-stone-600">Services, from land surveying to finished buildings.</p></div>
          </div>
          <div className="flex flex-col justify-between rounded-3xl bg-orange-500 p-6 text-white md:min-h-56">
            <p className="text-sm">Our promise</p>
            <p className="font-display text-3xl font-bold leading-tight">Passion. Power. Integrity.</p>
          </div>
          <div className="relative overflow-hidden rounded-3xl md:min-h-56">
            <Photo src="/images/hero.jpg" label="JE Power Construction at work" className="absolute inset-0 h-full w-full" />
          </div>
          <div className="flex flex-col justify-between rounded-3xl bg-white p-6 md:min-h-56">
            <p className="text-sm text-stone-600">Based in</p>
            <div><p className="font-display text-3xl font-bold leading-tight">Tabora, Greater Accra</p><p className="mt-2 text-sm text-stone-600">Call us to book a site visit.</p></div>
          </div>
        </div>
      </section>
    </>
  )
}

function Marquee() {
  const items = ALL
  return (
    <div className="overflow-hidden py-8" aria-hidden="true">
      <div className="marquee flex w-max gap-12 whitespace-nowrap font-mono text-sm uppercase tracking-wide text-stone-500">
        {[...items, ...items, ...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-12">{t}<span className="text-orange-500">&#9632;</span></span>
        ))}
      </div>
    </div>
  )
}

function Services() {
  const [i, setI] = useState(0)
  const g = GROUPS[i]
  return (
    <section id="services" className="mx-auto max-w-6xl px-5 py-20">
      <p className="mb-4 text-center font-mono text-xs uppercase tracking-widest text-stone-500">How we work</p>
      <ScrollText text="From site plan to finished building" />
      <p className="mx-auto mt-5 max-w-md text-center text-stone-600">Choose an area to see the services it covers.</p>
      <div role="tablist" className="mx-auto mt-10 flex max-w-3xl gap-1 overflow-x-auto rounded-full bg-stone-200/70 p-1.5">
        {GROUPS.map((x, n) => (
          <button key={x.tab} role="tab" aria-selected={n === i} onClick={() => setI(n)} className={`flex-1 whitespace-nowrap rounded-full px-4 py-2.5 font-mono text-xs uppercase tracking-wide transition-colors ${n === i ? 'bg-white text-stone-900 shadow-sm' : 'text-stone-500 hover:text-stone-900'}`}>
            {x.tab}
          </button>
        ))}
      </div>
      <div key={i} role="tabpanel" className="tab-in mt-4 grid overflow-hidden rounded-3xl bg-white md:grid-cols-2">
        <div className="flex flex-col justify-center gap-5 p-8 md:p-12">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-500 font-display text-xl font-bold text-white">{g.items.length}</span>
          <h3 className="font-display text-4xl font-bold leading-tight">{g.tab}</h3>
          <p className="max-w-sm text-stone-600">{g.text}</p>
          <ul className="grid gap-x-6 gap-y-2 sm:grid-cols-2">
            {g.items.map((s) => (
              <li key={s} className="flex items-start gap-2 font-medium">
                <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-orange-500 text-xs text-white" aria-hidden="true">&#10003;</span>
                {s}
              </li>
            ))}
          </ul>
          <div><Pill href="#contact" dark>Get a quote</Pill></div>
        </div>
        <div className={`grid h-full gap-1 bg-stone-100 p-1 ${g.imgs.length > 1 ? 'grid-cols-2' : ''}`}>
          {g.imgs.map((src, n) => (
            <div key={src} className="group overflow-hidden rounded-2xl">
              <Photo src={src} label={`${g.tab} photo ${n + 1}`} className={`h-full w-full transition-transform duration-700 group-hover:scale-105 ${g.imgs.length > 1 ? 'aspect-[3/4]' : 'aspect-[4/3] md:aspect-auto md:min-h-96'}`} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5">
      <div className="grid gap-8 rounded-3xl bg-stone-900 p-8 text-white md:grid-cols-2 md:p-14">
        <h2 className="font-display text-4xl font-bold leading-tight sm:text-5xl">A construction company that stands behind its work.</h2>
        <div className="space-y-4 text-stone-300">
          <p>JE Power Construction Company Limited is based in Tabora, Greater Accra. We take on building, civil and structural projects for homeowners, businesses and institutions.</p>
          <p>Passion drives the quality of our craft. Power is the strength of our team and our structures. Integrity means we price honestly, communicate clearly and finish what we start.</p>
        </div>
      </div>
    </section>
  )
}



function Footer() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between">
        <Logo light />
        <p className="text-sm">&copy; {new Date().getFullYear()} JE Power Construction Company Limited. We build with passion, power and integrity.</p>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="bg-stone-100 font-body text-stone-900 antialiased">
      <Loader />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Build3D />
        <Services />
        <About />
        <StackedProjects />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}









