import { Reveal, RevealText } from './Reveal'
import { Magnetic } from './Magnetic'
import { Marquee } from './Marquee'
import { useSiteText } from '../content/useSiteText'

export function Booking() {
  const marquee = useSiteText('booking.marquee')
  const heading1 = useSiteText('booking.heading1')
  const heading2 = useSiteText('booking.heading2')
  const paragraph = useSiteText('booking.paragraph')
  const cta = useSiteText('booking.cta')
  const email = useSiteText('booking.email')
  const studioValue = useSiteText('booking.studioValue')
  const hoursValue = useSiteText('booking.hoursValue')

  return (
    <section id="booking" className="grain relative bg-ink-soft text-paper">
      <Marquee text={marquee} />

      <div className="mx-auto max-w-6xl px-6 py-28 md:px-10 md:py-40">
        <div className="flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <h2 className="font-display text-[12vw] leading-[0.95] tracking-tightest md:text-7xl">
              <RevealText text={heading1} />
              <br />
              <RevealText text={heading2} delay={0.15} className="italic text-brand-400" />
            </h2>
            <p className="mt-6 max-w-md text-paper/55">{paragraph}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <Magnetic>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center rounded-full bg-brand-500 px-9 py-5 text-base font-medium tracking-wide text-paper transition-colors hover:bg-brand-400"
              >
                {cta} &rarr;
              </a>
            </Magnetic>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-8 border-t border-paper/10 pt-10 text-sm text-paper/60 sm:grid-cols-3">
          <div>
            <p className="mb-1 text-xs uppercase tracking-[0.2em] text-paper/35">Studio</p>
            <p>{studioValue}</p>
          </div>
          <div>
            <p className="mb-1 text-xs uppercase tracking-[0.2em] text-paper/35">Contact</p>
            <p>{email}</p>
          </div>
          <div>
            <p className="mb-1 text-xs uppercase tracking-[0.2em] text-paper/35">Hours</p>
            <p>{hoursValue}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
