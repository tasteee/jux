import { motion } from 'motion/react'
import type { ReactNode } from 'react'

type RevealProps = {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'span'
}

export function Reveal({ children, delay = 0, y = 28, className, as = 'div' }: RevealProps) {
  const initial = { opacity: 0, y }
  const animate = { opacity: 1, y: 0 }
  const transition = { duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] as const }
  const viewport = { once: true, margin: '-10% 0px -10% 0px' } as const

  if (as === 'span') {
    return (
      <motion.span className={className} initial={initial} whileInView={animate} viewport={viewport} transition={transition}>
        {children}
      </motion.span>
    )
  }

  return (
    <motion.div className={className} initial={initial} whileInView={animate} viewport={viewport} transition={transition}>
      {children}
    </motion.div>
  )
}

type TextSegment = { text: string; className?: string }

type RevealTextProps = {
  text?: string
  segments?: TextSegment[]
  className?: string
  delay?: number
}

export function RevealText({ text, segments, className, delay = 0 }: RevealTextProps) {
  const source = segments ?? [{ text: text ?? '' }]
  const words = source.flatMap((segment) =>
    segment.text
      .split(' ')
      .filter(Boolean)
      .map((word) => ({ word, className: segment.className })),
  )

  return (
    <span className={className} style={{ display: 'inline-block' }}>
      {words.map(({ word, className: wordClassName }, i) => (
        // The IntersectionObserver trigger must live on this unclipped, untransformed
        // wrapper — putting whileInView on the masked/transformed inner span means its
        // own overflow:hidden clips the intersection rect to zero and it never fires.
        <motion.span
          key={i}
          style={{ display: 'inline-block', overflow: 'hidden', marginRight: '0.28em' }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10% 0px -10% 0px' }}
        >
          <motion.span
            className={wordClassName}
            style={{ display: 'inline-block' }}
            variants={{
              hidden: { y: '110%' },
              visible: {
                y: '0%',
                transition: { duration: 0.85, delay: delay + i * 0.045, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            {word}
          </motion.span>
        </motion.span>
      ))}
    </span>
  )
}
