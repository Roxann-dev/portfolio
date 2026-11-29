import { motion, useReducedMotion } from 'motion/react'

// Illustrative series — a nod to the air-quality project, not real readings.
const series = [42, 38, 45, 51, 47, 58, 54, 49, 61, 57, 66, 59, 63, 70, 64, 72]

function toPath(values, w, h, pad = 3) {
  const max = Math.max(...values)
  const min = Math.min(...values)
  const step = (w - pad * 2) / (values.length - 1)
  const y = (v) => h - pad - ((v - min) / (max - min)) * (h - pad * 2)
  return values.map((v, i) => `${i ? 'L' : 'M'}${(pad + i * step).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')
}

export function Sparkline({ className, delay = 0 }) {
  const reduce = useReducedMotion()
  const w = 200
  const h = 48
  const line = toPath(series, w, h)
  const area = `${line} L${w - 3} ${h} L3 ${h} Z`

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} preserveAspectRatio="none" aria-hidden>
      <defs>
        <linearGradient id="spark-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.35" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill="url(#spark-fill)"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: delay + 0.9, duration: 0.8 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="var(--accent-ink)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
        initial={reduce ? false : { pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ delay, duration: 1.4, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.circle
        cx={w - 3}
        cy={3}
        r="3"
        fill="var(--accent-ink)"
        initial={reduce ? false : { scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 1.3, type: 'spring', stiffness: 400, damping: 15 }}
      />
    </svg>
  )
}
