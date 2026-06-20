import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { Reveal, RevealText } from './Reveal'
import { useSiteText } from '../content/useSiteText'

export function About() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], [-40, 40])

  const eyebrow = useSiteText('about.eyebrow')
  const heading1 = useSiteText('about.heading1')
  const heading2 = useSiteText('about.heading2')
  const paragraph = useSiteText('about.paragraph')
  const portraitTitle = useSiteText('about.portraitTitle')
  const portraitCaption = useSiteText('about.portraitCaption')
  const credentials = [
    useSiteText('about.credential1'),
    useSiteText('about.credential2'),
    useSiteText('about.credential3'),
    useSiteText('about.credential4'),
  ]

  return (
    <section id="about" ref={ref} className="relative bg-paper px-6 py-28 text-ink md:px-10 md:py-40">
      <div className="mx-auto grid max-w-6xl gap-16 md:grid-cols-2 md:gap-20">
        <Reveal className="order-2 md:order-1">
          <p className="mb-5 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-brand-500">
            <span className="font-display text-2xl text-brand-500/30">03</span>
            {eyebrow}
          </p>
          <h2 className="font-display text-5xl tracking-tightest md:text-6xl">
            <RevealText text={heading1} />
            <br />
            <RevealText text={heading2} delay={0.15} className="italic text-brand-500" />
          </h2>

          <p className="mt-8 max-w-md text-base leading-relaxed text-ink/65">{paragraph}</p>

          <ul className="mt-10 flex flex-col gap-4">
            {credentials.map((c, i) => (
              <Reveal key={c} delay={i * 0.08}>
                <li className="flex items-center gap-3 text-sm text-ink/70">
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500" />
                  {c}
                </li>
              </Reveal>
            ))}
          </ul>
        </Reveal>

        <Reveal className="order-1 md:order-2" y={40}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink">
            <motion.div
              style={{ y: imgY }}
              className="absolute inset-[-10%] flex items-center justify-center bg-gradient-to-br from-brand-700 via-ink to-ink"
            >
              <span className="font-display text-[12rem] text-paper/10">R</span>
            </motion.div>
            <div className="absolute bottom-6 left-6 right-6 rounded-xl bg-ink/60 p-4 backdrop-blur-sm">
              <p className="font-display text-lg text-paper">{portraitTitle}</p>
              <p className="text-xs text-paper/50">{portraitCaption}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
