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
    </section>
  )
}
