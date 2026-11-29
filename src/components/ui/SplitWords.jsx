import { motion, useReducedMotion } from 'motion/react'

/**
 * Reveals a line word by word. Pass `parts` as an array of strings or
 * { text, serif } objects so a few words can switch to the italic serif.
 */
export function SplitWords({ parts, className, delay = 0, stagger = 0.06, animateOnMount = false }) {
  const reduce = useReducedMotion()
  const words = parts.flatMap((part) => {
    const { text, serif } = typeof part === 'string' ? { text: part, serif: false } : part
    return text.split(' ').filter(Boolean).map((w) => ({ w, serif }))
  })

  const trigger = animateOnMount ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }

  return (
    <motion.span className={className} initial={reduce ? false : 'hidden'} {...trigger} aria-label={words.map((x) => x.w).join(' ')}>
      {words.map(({ w, serif }, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-bottom">
          <motion.span
            className={`inline-block ${serif ? 'font-serif italic font-normal tracking-normal' : ''}`}
            variants={{
              hidden: { y: '110%' },
              show: { y: 0, transition: { duration: 1, delay: delay + i * stagger, ease: [0.16, 1, 0.3, 1] } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 && '\u00a0'}
        </span>
      ))}
    </motion.span>
  )
}
