import { Reveal } from './Reveal'
import { SplitWords } from './SplitWords'

export function SectionHeader({ index, label, title, children }) {
  return (
    <header className="mb-14 md:mb-20 grid gap-6 md:grid-cols-12 md:items-end">
      <Reveal className="md:col-span-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
        <span className="text-accent-ink">{index}</span>
        <span className="h-px w-8 bg-line" />
        {label}
      </Reveal>
      <div className="md:col-span-9">
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-medium tracking-[-0.035em] leading-[1.02]">
          <SplitWords parts={title} />
        </h2>
        {children && (
          <Reveal delay={0.15} className="mt-5 max-w-xl text-muted text-lg leading-relaxed">
            {children}
          </Reveal>
        )}
      </div>
    </header>
  )
}
