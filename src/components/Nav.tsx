import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { Magnetic } from './Magnetic'
import { useSiteText } from '../content/useSiteText'

const LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#testimonials', label: 'Reviews' },
]

export function Nav() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const brand = useSiteText('nav.brand')
  const cta = useSiteText('nav.cta')

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(latest > prev && latest > 160)
    setSolid(latest > 24)
  })

  return (
    <motion.header
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div
        className={`flex items-center justify-between px-6 md:px-10 py-5 transition-colors duration-500 ${
          solid ? 'bg-ink/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'
        }`}
      >
        <a href="#top" className="font-display text-xl tracking-tight text-paper">
          {brand}<span className="text-brand-400">.</span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-sm text-paper/70 hover:text-paper transition-colors group"
            >
              {link.label}
              <span className="absolute left-0 -bottom-1 h-px w-0 bg-brand-400 transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <Magnetic>
          <a
            href="#booking"
            className="inline-flex items-center rounded-full bg-brand-500 px-5 py-2.5 text-sm font-medium text-paper transition-colors hover:bg-brand-400"
          >
            {cta}
          </a>
        </Magnetic>
      </div>
    </motion.header>
  )
}
