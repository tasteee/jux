import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { RevealText } from './Reveal'
import { Magnetic } from './Magnetic'
import { useSiteText } from '../content/useSiteText'

export function Hero() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  const eyebrow = useSiteText('hero.eyebrow')
  const heading1 = useSiteText('hero.heading1')
  const heading2 = useSiteText('hero.heading2')
  const subhead = useSiteText('hero.subhead')
  const ctaPrimary = useSiteText('hero.ctaPrimary')
  const ctaSecondary = useSiteText('hero.ctaSecondary')
  const tagLeft = useSiteText('hero.tagLeft')
  const tagRight = useSiteText('hero.tagRight')
  const scrollLabel = useSiteText('hero.scrollLabel')

  const blobY = useTransform(scrollYProgress, [0, 1], [0, 180])
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      id="top"
      ref={ref}
      className="grain relative flex h-[100svh] min-h-[640px] w-full flex-col justify-between overflow-hidden bg-ink text-paper"
    >
      <motion.div
        style={{ y: blobY }}
        className="pointer-events-none absolute -right-1/4 top-[-10%] h-[70vh] w-[70vh] rounded-full bg-brand-600/40 blur-[120px]"
      />
      <motion.div
        style={{ y: useTransform(scrollYProgress, [0, 1], [0, -120]) }}
        className="pointer-events-none absolute -left-1/4 bottom-[-10%] h-[50vh] w-[50vh] rounded-full bg-brand-500/20 blur-[100px]"
      />

      <div className="absolute inset-0 flex items-center justify-center select-none">
        <span className="font-display text-[34vw] leading-none text-paper/[0.03]">R</span>
      </div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-start justify-center px-6 md:px-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-brand-300"
        >
          <span className="h-px w-8 bg-brand-400" />
          {eyebrow}
        </motion.p>

        <h1 className="font-display text-[13vw] leading-[0.95] tracking-tightest md:text-[7.5vw]">
          <RevealText text={heading1} delay={0.3} />
          <br />
          <RevealText text={heading2} delay={0.55} className="italic text-brand-400" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-md text-base text-paper/60 md:text-lg"
        >
          {subhead}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <Magnetic>
            <a
              href="#booking"
              className="inline-flex items-center rounded-full bg-brand-500 px-7 py-3.5 text-sm font-medium tracking-wide text-paper transition-colors hover:bg-brand-400"
            >
              {ctaPrimary}
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href="#services"
              className="inline-flex items-center rounded-full border border-paper/25 px-7 py-3.5 text-sm font-medium tracking-wide text-paper/90 transition-colors hover:border-paper/60"
            >
              {ctaSecondary}
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 1.4 }}
        className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-6 pb-8 text-xs uppercase tracking-[0.25em] text-paper/40 md:px-10"
      >
        <span>{tagLeft}</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2"
        >
          <span className="hidden md:inline">{scrollLabel}</span>
          <span className="h-8 w-px bg-paper/30" />
        </motion.div>
        <span>{tagRight}</span>
      </motion.div>
    </section>
  )
}
