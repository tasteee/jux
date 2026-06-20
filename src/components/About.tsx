import { useSiteText } from '../content/useSiteText'
import { SitePhoto } from './SitePhoto'

export function About() {
  const eyebrow = useSiteText('about.eyebrow')
  const heading1 = useSiteText('about.heading1')
  const heading2 = useSiteText('about.heading2')
  const paragraph = useSiteText('about.paragraph')
  const portraitTitle = useSiteText('about.portraitTitle')
  const portraitCaption = useSiteText('about.portraitCaption')
  const portrait = useSiteText('about.portrait')
  const credentials = [
    useSiteText('about.credential1'),
    useSiteText('about.credential2'),
    useSiteText('about.credential3'),
    useSiteText('about.credential4'),
  ]

  return (
    <section id="about" className="relative bg-paper px-6 py-28 text-ink md:px-10 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:gap-20">
        <div className="order-2 md:order-1">
          <p className="mb-5 flex items-center gap-4 text-sm uppercase tracking-[0.3em] text-brand-600">
            <span className="font-display text-2xl text-brand-500/40">03</span>
            {eyebrow}
          </p>
          <h2 className="font-display text-5xl tracking-tightest md:text-6xl">
            {heading1}
            <br />
            <span className="italic text-brand-500">{heading2}</span>
          </h2>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-ink/85">{paragraph}</p>

          <ul className="mt-10 flex flex-col gap-4">
            {credentials.map((c) => (
              <li key={c} className="flex items-center gap-3 text-base text-ink/85">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                {c}
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink">
            {portrait ? (
              <SitePhoto src={portrait} alt={portraitTitle} />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-700 via-ink to-ink">
                <span className="font-display text-[12rem] text-paper/10">R</span>
              </div>
            )}
            <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-ink/70 p-4 backdrop-blur-sm">
              <p className="font-display text-lg text-paper">{portraitTitle}</p>
              <p className="text-sm text-paper/80">{portraitCaption}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
