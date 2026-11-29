import { useRef } from 'react'
import { motion, useScroll, useSpring } from 'motion/react'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Reveal } from '../components/ui/Reveal'
import { education } from '../data/profile'

export function Journey() {
  const listRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="journey" className="mx-auto max-w-[1320px] px-5 py-28 md:px-10 md:py-40">
      <SectionHeader index="04" label="Parcours" title={['Un parcours', { text: 'scientifique', serif: true }, 'avant tout.']} />

      <ol ref={listRef} className="relative md:ml-[25%]">
        <span aria-hidden className="absolute left-[7px] top-2 bottom-2 w-px bg-line" />
        <motion.span aria-hidden style={{ scaleY: progress }} className="absolute left-[7px] top-2 bottom-2 w-px origin-top bg-accent-ink" />

        {education.map((e, i) => (
          <Reveal as="li" key={e.title} delay={i * 0.05} className="relative pb-14 pl-12 last:pb-0">
            <span className="absolute left-0 top-1.5 grid size-[15px] place-items-center rounded-full border border-line bg-bg">
              <span className={`size-[7px] rounded-full ${i === 0 ? 'bg-accent' : 'bg-muted/50'}`} />
            </span>
            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {e.period}
              <span className={`rounded-full px-2.5 py-0.5 ${i === 0 ? 'bg-accent text-on-accent' : 'border border-line'}`}>{e.tag}</span>
            </div>
            <div className="mt-4 flex items-center gap-4 md:gap-5">
              {e.logo && (
                <img
                  src={e.logo.src}
                  alt={e.logo.alt}
                  width="219"
                  height="147"
                  className="h-14 w-auto shrink-0 rounded-xl ring-1 ring-line md:h-16"
                />
              )}
              <div>
                <h3 className="text-2xl font-medium tracking-[-0.025em] md:text-3xl">{e.title}</h3>
                <p className="mt-1 text-muted">{e.place}</p>
              </div>
            </div>
            {e.detail && <p className="mt-4 max-w-2xl leading-relaxed text-muted">{e.detail}</p>}
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
