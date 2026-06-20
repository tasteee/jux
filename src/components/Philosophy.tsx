import { Reveal, RevealText } from './Reveal'

export function Philosophy() {
  return (
    <section className="relative bg-paper px-6 py-28 text-ink md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="mb-10 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-brand-500">
            <span className="font-display text-2xl text-brand-500/30">01</span>
            Philosophy
          </p>
        </Reveal>

        <h2 className="font-display text-[9vw] leading-[1.05] tracking-tightest md:text-[4.2vw]">
          <RevealText text="Esthetics is not a routine." />
          <br />
          <RevealText
            delay={0.15}
            segments={[
              { text: "It's a" },
              { text: 'craft,', className: 'italic text-brand-500' },
              { text: 'practiced with precision,' },
            ]}
          />
          <br />
          <RevealText delay={0.35} text="patience, and an artist's hand." />
        </h2>

        <div className="mt-16 grid gap-12 md:grid-cols-3">
          {[
            {
              n: '01',
              t: 'Listen first',
              d: 'Every session begins with your skin’s story — not a script.',
            },
            {
              n: '02',
              t: 'Work in silence',
              d: 'No rush, no noise. Just focused, deliberate hands.',
            },
            {
              n: '03',
              t: 'Reveal, don’t mask',
              d: 'The goal is skin that needs less covering up, not more.',
            },
          ].map((item, i) => (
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
