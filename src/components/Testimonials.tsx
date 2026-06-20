import { Reveal } from './Reveal'

const QUOTES = [
  {
    quote:
      'I’ve never left a facial looking like I just won an award. She doesn’t just treat skin, she sculpts confidence.',
    name: 'Mara D.',
    role: 'Client since 2021',
  },
  {
    quote:
      'The studio feels like a private gallery. The work feels like art. My skin has never looked this alive.',
    name: 'Priya S.',
    role: 'Bridal client',
  },
  {
    quote:
      'Precise, intuitive, and completely obsessed with getting it right. Worth every minute, every penny.',
    name: 'Lena K.',
    role: 'Monthly regular',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-paper px-6 py-28 text-ink md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-16">
          <p className="mb-5 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-brand-500">
            <span className="font-display text-2xl text-brand-500/30">05</span>
            In their words
          </p>
          <h2 className="font-display text-5xl tracking-tightest md:text-6xl">
            Worth every penny.
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {QUOTES.map((q, i) => (
            <Reveal key={q.name} delay={i * 0.1}>
              <figure className="flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-paper-soft/60 p-8">
                <span className="font-display text-5xl leading-none text-brand-500/40">&ldquo;</span>
                <blockquote className="mt-4 flex-1 text-lg leading-relaxed text-ink/80">
                  {q.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-ink/10 pt-4 text-sm">
                  <span className="font-medium text-ink">{q.name}</span>
                  <span className="ml-2 text-ink/50">{q.role}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
