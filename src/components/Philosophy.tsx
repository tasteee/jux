import { Reveal, RevealText } from './Reveal'
import { useSiteText } from '../content/useSiteText'

export function Philosophy() {
  const eyebrow = useSiteText('philosophy.eyebrow')
  const heading1 = useSiteText('philosophy.heading1')
  const heading2 = useSiteText('philosophy.heading2')

  const principles = [
    { n: '01', t: useSiteText('philosophy.principle1Title'), d: useSiteText('philosophy.principle1Desc') },
    { n: '02', t: useSiteText('philosophy.principle2Title'), d: useSiteText('philosophy.principle2Desc') },
    { n: '03', t: useSiteText('philosophy.principle3Title'), d: useSiteText('philosophy.principle3Desc') },
  ]

  return (
    <section className="relative bg-paper px-6 py-28 text-ink md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-10 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-brand-500">
            <span className="font-display text-2xl text-brand-500/30">01</span>
            {eyebrow}
          </p>
        </Reveal>

        <h2 className="font-display text-[9vw] leading-[1.05] tracking-tightest md:text-[4.2vw]">
          <RevealText text={heading1} />
          <br />
          <RevealText delay={0.15} text={heading2} />
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {principles.map((item, i) => (
            <Reveal key={item.n} delay={i * 0.1}>
              <div className="border-t border-ink/10 pt-6">
                <span className="font-display text-sm text-brand-500">{item.n}</span>
                <h3 className="mt-3 font-display text-2xl">{item.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{item.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
