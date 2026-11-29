import { motion } from 'motion/react'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Reveal } from '../components/ui/Reveal'
import { languages, interests } from '../data/profile'

export function Beyond() {
  return (
    <section id="beyond" className="mx-auto max-w-[1320px] px-5 pb-28 md:px-10 md:pb-40">
      <SectionHeader index="05" label="En dehors du code" title={['Ce qui m’équilibre', { text: 'loin de l’écran.', serif: true }]} />

      <div className="grid gap-4 md:grid-cols-12 md:gap-5">
        <Reveal className="rounded-3xl border border-line bg-surface p-7 md:col-span-7 md:p-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Langues</p>
          <ul className="mt-8 divide-y divide-line">
            {languages.map((l, i) => (
              <li key={l.name} className="flex items-center justify-between gap-6 py-5 first:pt-0 last:pb-0">
                <div>
                  <p className="text-xl font-medium tracking-tight">{l.name}</p>
                  <p className="text-sm text-muted">{l.level}</p>
                </div>
                <div className="flex gap-1.5" aria-label={`${l.score} sur 5`}>
                  {Array.from({ length: 5 }, (_, d) => (
                    <motion.span
                      key={d}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1 + d * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className={`h-1.5 w-6 origin-left rounded-full sm:w-9 ${d < l.score ? 'bg-accent-ink' : 'bg-line'}`}
                    />
                  ))}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col rounded-3xl border border-line bg-surface p-7 md:col-span-5 md:p-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Centres d’intérêt</p>
          <div className="mt-8 flex flex-1 flex-col justify-between gap-8">
            {interests.map((g) => (
              <div key={g.group}>
                <p className="text-sm text-muted">{g.group}</p>
                <p className="mt-1 text-4xl font-medium tracking-[-0.035em] md:text-5xl">
                  {g.items.map((item, i) => (
                    <span key={item}>
                      {i > 0 && <span className="font-serif italic font-normal text-muted"> & </span>}
                      {item}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
