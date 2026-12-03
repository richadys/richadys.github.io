import { useState } from 'react'

const PHONES = ['0302409919', '0242530083']
const EMAIL = 'jepowerbuildersconstruction99@gmail.com'
const ADDRESS = 'P.O. Box Nii Okaiman, Main Street, Tabora, Greater Accra'
const WHATSAPP = 'https://wa.me/233242530083'

// Edit these: project name, a short description, and the photo in public/images
const WORK = [
  { kind: 'Design render', title: 'Twin Duplex with Garden', text: 'Contemporary twin duplex with glass balconies and a landscaped garden.', img: '/images/project-new.jpg' },
  { kind: 'Building construction', title: 'Buildings made to last', text: 'Residential, commercial and institutional buildings, from foundation to finishing.', img: '/images/project-1.jpg' },
  { kind: 'Civil and structural', title: 'Strong foundations and structures', text: 'Sound structural design and civil works built to last and to code.', img: '/images/project-2.jpg' },
  { kind: 'Project management', title: 'On time and on budget', text: 'We plan, schedule and supervise every stage so nothing slips.', img: '/images/project-3.jpg' },
  { kind: 'Renovation and maintenance', title: 'Fresh life for existing buildings', text: 'Upgrades, repairs and regular upkeep that keep your property in good shape.', img: '/images/project-4.jpg' },
  { kind: 'General construction', title: 'Every kind of site work', text: 'Fencing, drainage, paving, roofing and other works your site needs.', img: '/images/project-5.jpg' },
]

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

export function StackedProjects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20">
      <h2 className="font-display text-4xl font-bold sm:text-6xl">Our projects</h2>
      <p className="mt-3 max-w-lg text-stone-600">The kinds of work we take on, from the first block to the final coat of paint.</p>
      <div className="mt-10">
        {WORK.map((w, i) => (
          <article
            key={w.img}
            style={{ top: `${96 + i * 14}px` }}
            className="group mb-6 grid overflow-hidden rounded-3xl bg-white shadow-sm md:sticky md:mb-10 md:min-h-[26rem] md:grid-cols-2"
          >
            <div className={`flex flex-col justify-center gap-5 p-8 md:p-12 ${i % 2 ? 'md:order-2' : ''}`}>
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-orange-500 font-display text-xl font-bold text-white">{i + 1}</span>
              <p className="font-mono text-xs uppercase tracking-widest text-stone-500">{w.kind}</p>
              <h3 className="font-display text-4xl font-bold leading-tight">{w.title}</h3>
              <p className="max-w-sm text-stone-600">{w.text}</p>
              <div>
                <a href="#contact" className="inline-block rounded-full bg-stone-100 px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wide hover:bg-orange-500 hover:text-white">
                  Discuss a similar project
                </a>
              </div>
            </div>
            <div className="overflow-hidden">
              <Photo src={w.img} label={w.title} className="aspect-[4/3] h-full w-full transition-transform duration-700 group-hover:scale-105 md:aspect-auto" />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

const OPTIONS = [
  { label: 'Phone', word: 'Call', text: `Speak to us directly on ${PHONES[0]} or ${PHONES[1]}.`, cta: `Call ${PHONES[0]}`, href: `tel:${PHONES[0]}` },
  { label: 'WhatsApp', word: 'Chat', text: 'Send your plans or photos and get a quick reply.', cta: 'Open WhatsApp', href: WHATSAPP },
  { label: 'Email', word: 'Write', text: EMAIL, cta: 'Send an email', href: `mailto:${EMAIL}` },
]

export function ContactSectionOld() {
  const [active, setActive] = useState(0)
  const [sent, setSent] = useState(false)

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const body = `Name: ${d.get('name')}\nPhone: ${d.get('phone')}\n\n${d.get('message')}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Website enquiry from ' + d.get('name'))}&body=${encodeURIComponent(body)}`
    setSent(true)
  }
  const f = 'peer mt-1 w-full rounded-2xl border border-stone-200 bg-stone-50 px-4 py-3 transition-colors focus:border-orange-500 focus:bg-white focus:outline-2 focus:outline-orange-500'

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 pb-20">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="md:pt-6">
          <h2 className="font-display text-4xl font-bold leading-tight sm:text-6xl">Let&rsquo;s talk about your project</h2>
          <p className="mt-5 max-w-sm text-stone-600">Choose how you would like to reach us. We answer every enquiry.</p>
          <p className="mt-8 font-mono text-xs uppercase tracking-widest text-stone-500">Visit us</p>
          <p className="mt-2 max-w-xs">{ADDRESS}</p>
        </div>
        <div className="space-y-3">
          {OPTIONS.map((o, i) => (
            <div
              key={o.label}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={`rounded-3xl p-5 transition-colors duration-300 ${active === i ? 'bg-orange-500 text-white' : 'bg-white text-stone-900'}`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-widest">{o.label}</span>
                <span className="font-display text-3xl font-bold">{o.word}</span>
              </div>
              <p className={`mt-3 break-all text-sm ${active === i ? 'text-orange-50' : 'text-stone-600'}`}>{o.text}</p>
              <a
                href={o.href}
                target={o.label === 'WhatsApp' ? '_blank' : undefined}
                rel="noreferrer"
                className="mt-4 block rounded-full bg-stone-900 py-3 text-center font-mono text-xs font-medium uppercase tracking-wide text-white hover:bg-stone-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-900"
              >
                {o.cta}
              </a>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-3 rounded-3xl bg-white p-6 md:p-10">
        {sent ? (
          <div role="status" className="py-8 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-orange-500 text-2xl text-white">&#10003;</span>
            <h3 className="mt-5 font-display text-3xl font-bold">Your message is ready</h3>
            <p className="mx-auto mt-2 max-w-sm text-stone-600">Your email app should have opened with the details filled in. Press send there to reach us.</p>
            <button onClick={() => setSent(false)} className="mt-6 rounded-full bg-stone-100 px-5 py-2.5 font-mono text-xs uppercase tracking-wide hover:bg-stone-200">Write another message</button>
          </div>
        ) : (
          <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
            <label className="block font-medium">Your name<input name="name" required className={f} /></label>
            <label className="block font-medium">Phone number<input name="phone" type="tel" required className={f} /></label>
            <label className="block font-medium md:col-span-2">Project details<textarea name="message" required rows={5} className={f} /></label>
            <button type="submit" className="rounded-full bg-orange-500 py-3.5 font-semibold text-white hover:bg-orange-600 md:col-span-2">Send enquiry</button>
          </form>
        )}
      </div>
    </section>
  )
}

// ===== Contact and social links (replaces the enquiry form) =====
const FACEBOOK = ''
const INSTAGRAM = ''
const LINKEDIN = ''

const ICON = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

const SOCIALS = [
  { name: 'WhatsApp', href: WHATSAPP, d: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" /> },
  { name: 'Facebook', href: FACEBOOK, d: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" /> },
  { name: 'Instagram', href: INSTAGRAM, d: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></> },
  { name: 'LinkedIn', href: LINKEDIN, d: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></> },
].filter((s) => s.href)

const REACH = [
  { text: `Call ${PHONES[0]}`, href: `tel:${PHONES[0]}` },
  { text: `Call ${PHONES[1]}`, href: `tel:${PHONES[1]}` },
  { text: 'Chat on WhatsApp', href: WHATSAPP },
  { text: EMAIL, href: `mailto:${EMAIL}` },
]

export function ContactSection() {
  return (
    <section id="contact" className="bg-stone-900 text-white">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <p className="font-mono text-xs uppercase tracking-widest text-orange-400">Contact</p>
        <h2 className="mt-3 font-display text-4xl font-bold sm:text-6xl">Let us build yours</h2>
        <p className="mt-3 max-w-lg text-stone-300">Send your plans or photos and get a quick reply.</p>

        <ul className="mt-10 space-y-4 text-lg">
          {REACH.map((r) => (
            <li key={r.text}>
              <a href={r.href} className="group inline-flex items-center gap-3 hover:text-orange-400">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-orange-500" aria-hidden="true" {...ICON} strokeWidth={3}><path d="M9 6l6 6-6 6" /></svg>
                {r.text}
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 flex flex-wrap gap-4">
          {SOCIALS.map((s) => (
            <a
              key={s.name}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.name}
              className="grid h-12 w-12 place-items-center rounded-full border border-orange-500/60 text-orange-500 transition-colors hover:bg-orange-500 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true" {...ICON}>{s.d}</svg>
            </a>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/15 pt-6 text-sm text-stone-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{ADDRESS}</p>
          <p>&copy; {new Date().getFullYear()} JE Power Construction Company Limited. All rights reserved.</p>
          <a href="#" className="text-orange-400 hover:text-orange-300">Back to top</a>
        </div>
      </div>
    </section>
  )
}