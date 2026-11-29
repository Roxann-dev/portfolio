import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { SectionHeader } from '../components/ui/SectionHeader'
import { Reveal } from '../components/ui/Reveal'
import { Icon } from '../components/ui/Icon'
import { projects } from '../data/projects'
import { profile } from '../data/profile'

const filters = [
  { id: 'all', label: 'Tous' },
  { id: 'dev', label: 'Développement' },
  { id: 'data', label: 'Data' },
]

export function Projects() {
  const [filter, setFilter] = useState('all')
  const visible = projects.filter((p) => filter === 'all' || p.kind === filter)

  return (
    <section id="projects" className="mx-auto max-w-[1320px] px-5 py-28 md:px-10 md:py-40">
      <SectionHeader index="02" label="Projets" title={['Des projets', { text: 'concrets,', serif: true }, 'de bout en bout.']}>
        Trois applications web, trois chaînes de données. Tous menés à HEI, seule, en binôme ou en équipe.
      </SectionHeader>

      <Reveal className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <LayoutGroup id="project-filter">
          <div role="tablist" aria-label="Filtrer les projets" className="inline-flex rounded-full border border-line bg-surface/60 p-1">
            {filters.map((f) => {
              const count = f.id === 'all' ? projects.length : projects.filter((p) => p.kind === f.id).length
              const selected = filter === f.id
              return (
                <button
                  key={f.id}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(f.id)}
                  className={`relative rounded-full px-4 py-2 text-sm transition-colors ${selected ? 'text-on-accent' : 'text-muted hover:text-fg'}`}
                >
                  {selected && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-accent" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />}
                  <span className="relative">
                    {f.label} <span className="font-mono text-[11px] opacity-60">{count}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </LayoutGroup>
        <a href={profile.links.github} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
          <Icon name="github" size={16} />
          Tout mon code sur GitHub
          <Icon name="arrowUpRight" size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>

      <motion.ul layout className="grid gap-4 md:grid-cols-2 md:gap-5">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} number={projects.indexOf(p) + 1} />
          ))}
        </AnimatePresence>
      </motion.ul>
    </section>
  )
}

function ProjectCard({ project, number }) {
  const isData = project.kind === 'data'

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-line bg-surface p-7 transition-colors duration-500 hover:border-fg/25 md:p-9"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 size-64 rounded-full opacity-0 blur-3xl transition-opacity duration-700 group-hover:opacity-20"
        style={{ background: 'var(--accent)' }}
      />

      <div className="relative flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.14em]">
        <span className="text-muted">{String(number).padStart(2, '0')}</span>
        <span
          className={`rounded-full px-2.5 py-1 ${isData ? 'bg-accent text-on-accent' : 'border border-line text-fg'}`}
        >
          {isData ? 'Data' : 'Dev'}
        </span>
      </div>

      <h3 className="relative mt-10 text-2xl font-medium tracking-[-0.025em] md:text-[1.75rem]">{project.title}</h3>
      <p className="relative mt-1 text-sm text-muted">{project.context}</p>
      <p className="relative mt-5 leading-relaxed">{project.summary}</p>

      <ul className="relative mt-5 space-y-2 text-[15px] text-muted">
        {project.highlights.map((h) => (
          <li key={h} className="flex gap-3">
            <span className="mt-[0.7em] h-px w-3 shrink-0 bg-accent-ink" />
            {h}
          </li>
        ))}
      </ul>

      <div className="relative mt-auto pt-8">
        <ul className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <li key={s} className="rounded-full bg-surface-2 px-2.5 py-1 font-mono text-[11px] text-muted">
              {s}
            </li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="group/link inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-sm transition-colors hover:border-fg/40"
              >
                <Icon name="github" size={14} />
                {l.label}
                <Icon name="arrowUpRight" size={13} className="transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            ))}
          </div>
        )}
      </div>
    </motion.li>
  )
}
