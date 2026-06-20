import { Reveal } from './Reveal'
import { useSiteText } from '../content/useSiteText'

export function Testimonials() {
  const eyebrow = useSiteText('testimonials.eyebrow')
  const heading = useSiteText('testimonials.heading')

  const quotes = [
    { quote: useSiteText('testimonials.quote1'), name: useSiteText('testimonials.name1'), role: useSiteText('testimonials.role1') },
    { quote: useSiteText('testimonials.quote2'), name: useSiteText('testimonials.name2'), role: useSiteText('testimonials.role2') },
    { quote: useSiteText('testimonials.quote3'), name: useSiteText('testimonials.name3'), role: useSiteText('testimonials.role3') },
  ]

  return (
    <section id="testimonials" className="relative bg-paper px-6 py-28 text-ink md:px-10 md:py-40">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-16">
          <p className="mb-5 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-brand-500">
            <span className="font-display text-2xl text-brand-500/30">05</span>
            {eyebrow}
          </p>
          <h2 className="font-display text-5xl tracking-tightest md:text-6xl">{heading}</h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {quotes.map((q, i) => (
            <Reveal key={i} delay={i * 0.1}>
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
