import { useState } from 'react'
import { useQuery } from 'convex/react'
import { api } from '../../convex/_generated/api'
import { Reveal } from './Reveal'
import { useSiteText } from '../content/useSiteText'

const FALLBACK_SERVICES = [
  { id: '01', name: 'Signature Facial', duration: '75 min', price: '$165' },
  { id: '02', name: 'Dermaplaning', duration: '45 min', price: '$95' },
  { id: '03', name: 'Chemical Resurfacing', duration: '60 min', price: '$140' },
  { id: '04', name: 'Microneedling', duration: '90 min', price: '$280' },
  { id: '05', name: 'LED Light Therapy', duration: '30 min', price: '$60' },
  { id: '06', name: 'Bridal Skin Prep', duration: 'Custom', price: 'Inquire' },
]

export function Services() {
  const [active, setActive] = useState<string | null>(null)
  const eyebrow = useSiteText('services.eyebrow')
  const heading = useSiteText('services.heading')
  const description = useSiteText('services.description')

  const remoteServices = useQuery(api.services.listPublic)
  const services =
    remoteServices && remoteServices.length > 0
      ? remoteServices.map((s, i) => ({ id: s._id, name: s.name, duration: s.duration, price: s.price, n: String(i + 1).padStart(2, '0') }))
      : FALLBACK_SERVICES.map((s) => ({ ...s, n: s.id }))

  return (
    <section id="services" className="grain relative bg-ink px-6 py-28 text-paper md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-16 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="mb-5 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-brand-300">
              <span className="font-display text-2xl text-brand-400/40">02</span>
              {eyebrow}
            </p>
            <h2 className="font-display text-5xl tracking-tightest md:text-6xl">{heading}</h2>
          </div>
          <p className="max-w-xs text-sm text-paper/50">{description}</p>
        </Reveal>

        <div>
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.05}>
              <a
                href="#booking"
                onMouseEnter={() => setActive(s.id)}
                onMouseLeave={() => setActive(null)}
                className="group relative flex items-center justify-between border-t border-paper/10 py-7 transition-colors last:border-b"
              >
                <span
                  className="absolute inset-0 -z-10 origin-left scale-x-0 bg-brand-600/30 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100"
                  aria-hidden
                />
                <div className="flex items-baseline gap-6">
                  <span className="font-display text-sm text-paper/30">{s.n}</span>
                  <h3 className="font-display text-3xl transition-transform duration-500 group-hover:translate-x-2 md:text-4xl">
                    {s.name}
                  </h3>
                </div>
                <div className="flex items-center gap-6 text-right">
                  <span className="hidden text-sm text-paper/40 sm:inline">{s.duration}</span>
                  <span className="font-display text-xl text-brand-300">{s.price}</span>
                  <span
                    className={`text-xl transition-transform duration-300 ${
                      active === s.id ? 'translate-x-1 text-brand-300' : 'text-paper/30'
                    }`}
                  >
                    &rarr;
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
