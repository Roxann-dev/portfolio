import { SectionHeader } from '../components/ui/SectionHeader'
import { Reveal } from '../components/ui/Reveal'
import { skillColumns, marquee } from '../data/skills'

export function Skills() {
  return (
    <section id="skills" className="py-28 md:py-40">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <SectionHeader index="03" label="Compétences" title={['Une boîte à outils,', { text: 'deux usages.', serif: true }]} />
      </div>

      <Marquee items={marquee} />

      <div className="mx-auto mt-16 grid max-w-[1320px] gap-4 px-5 md:mt-24 md:grid-cols-2 md:gap-5 md:px-10">
        {skillColumns.map((col, i) => (
          <Reveal key={col.id} delay={i * 0.1} className="rounded-3xl border border-line bg-surface p-7 md:p-10">
            <h3 className="text-3xl font-medium tracking-[-0.03em] md:text-4xl">
              {col.title} <span className="font-serif italic font-normal text-muted">{col.accent}</span>
            </h3>
            <div className="mt-10 space-y-7">
              {col.groups.map((g) => (
                <div key={g.name} className="grid gap-3 sm:grid-cols-[150px_1fr] sm:gap-6">
                  <p className="pt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{g.name}</p>
                  <ul className="flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-line px-3 py-1 text-sm transition-colors duration-300 hover:border-accent-ink hover:text-accent-ink"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Marquee({ items }) {
  const row = [...items, ...items]
  return (
    <div className="marquee relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-10">
        {row.map((s, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap text-4xl font-medium tracking-[-0.03em] md:text-6xl">
            <span className={i % 3 === 1 ? 'font-serif italic font-normal text-muted' : ''}>{s}</span>
            <span className="size-2 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </div>
  )
}
