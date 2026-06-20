import { motion } from 'motion/react'

export function Marquee({ text }: { text: string }) {
  const items = Array.from({ length: 8 }, () => text)

  return (
    <div className="relative flex overflow-hidden border-y border-paper/10 py-5">
      <motion.div
        className="flex shrink-0 gap-8 whitespace-nowrap pr-8"
        animate={{ x: ['0%', '-100%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
      >
        {items.map((t, i) => (
          <span key={i} className="font-display text-2xl text-paper/30 md:text-3xl">
            {t} <span className="text-brand-400">&middot;</span>
          </span>
        ))}
      </motion.div>
      <motion.div
        className="flex shrink-0 gap-8 whitespace-nowrap pr-8"
        animate={{ x: ['0%', '-100%'] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        aria-hidden
      >
        {items.map((t, i) => (
          <span key={i} className="font-display text-2xl text-paper/30 md:text-3xl">
            {t} <span className="text-brand-400">&middot;</span>
          </span>
        ))}
      </motion.div>
    </div>
  )
}
