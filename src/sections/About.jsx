import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Reveal } from '../components/ui/Reveal'
import { about } from '../data/profile'

export function About() {
  return (
    <section id="about" className="mx-auto max-w-[1320px] px-5 py-28 md:px-10 md:py-40">
      <SectionHeader index="01" label="À propos" title={['Deux façons de', { text: 'résoudre', serif: true }, 'un problème.']} />

      <div className="grid gap-16 md:grid-cols-12">
        <div className="space-y-6 text-lg leading-relaxed text-muted md:col-span-7 md:col-start-4 md:text-xl">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className={i === 0 ? 'text-fg' : undefined}>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>

      <ul className="mt-20 grid grid-cols-2 gap-x-6 gap-y-10 md:mt-28 md:grid-cols-4 md:gap-x-8">
        {about.stats.map((s, i) => (
          <Reveal as="li" key={s.label} delay={i * 0.08} className="border-t border-line pt-6">
            <p className="text-5xl font-medium tracking-[-0.04em] md:text-6xl">
              <CountUp value={s.value} />
            </p>
            <p className="mt-3 max-w-[18ch] text-sm text-muted">{s.label}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}

/** Animates the numeric part of values like "43k+" or "6"; leaves "L3" alone. */
function CountUp({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const reduce = useReducedMotion()
  const match = /^(\d+)(.*)$/.exec(value)
  const [display, setDisplay] = useState(match && !reduce ? `0${match[2]}` : value)

  useEffect(() => {
    if (!match || !inView || reduce) return
    const target = Number(match[1])
    const controls = animate(0, target, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(`${Math.round(v)}${match[2]}`),
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView])

  return <span ref={ref} className="tabular-nums">{display}</span>
}
