import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SplitWords } from '../components/ui/SplitWords'
import { Reveal } from '../components/ui/Reveal'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { profile } from '../data/profile'
import { scrollToHash } from '../hooks/useSmoothScroll'

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-line">
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-64 left-1/2 size-[720px] -translate-x-1/2 rounded-full opacity-[0.12] blur-[140px]"
        style={{ background: 'var(--accent)' }}
      />

      <div className="relative mx-auto max-w-[1320px] px-5 pt-28 pb-10 md:px-10 md:pt-40">
        <Reveal className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
          <span className="text-accent-ink">06</span>
          <span className="h-px w-8 bg-line" />
          Contact
        </Reveal>

        <h2 className="mt-8 text-[clamp(3rem,9vw,8rem)] font-medium leading-[0.92] tracking-[-0.05em]">
          <SplitWords parts={['Construisons quelque chose']} className="block" />
          <SplitWords parts={[{ text: 'ensemble.', serif: true }]} delay={0.2} className="block" />
        </h2>

        <Reveal delay={0.2} className="mt-10 max-w-xl text-lg text-muted">
          Une alternance en développement ou en data, une question sur un projet ? Je réponds vite.
        </Reveal>

        <Reveal delay={0.3} className="mt-12">
          <EmailCopy email={profile.email} />
        </Reveal>

        <Reveal delay={0.4} className="mt-10 flex flex-wrap gap-3">
          {profile.cv.map((cv, i) => (
            <Button key={cv.href} href={cv.href} download variant={i === 0 ? 'primary' : 'ghost'} icon={<Icon name="download" size={16} />}>
              {cv.label}
            </Button>
          ))}
          <Button href={profile.links.linkedin} target="_blank" rel="noreferrer" variant="ghost" icon={<Icon name="arrowUpRight" size={16} />}>
            LinkedIn
          </Button>
          <Button href={profile.links.github} target="_blank" rel="noreferrer" variant="ghost" icon={<Icon name="arrowUpRight" size={16} />}>
            GitHub
          </Button>
        </Reveal>

        <Footer />
      </div>
    </section>
  )
}

function EmailCopy({ email }) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const t = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${email}`
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="group relative text-2xl font-medium tracking-[-0.03em] sm:text-4xl md:text-5xl"
      >
        {email}
        <span className="absolute -bottom-1 left-0 h-[2px] w-full origin-right scale-x-0 bg-accent-ink transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
      </a>
      <button
        onClick={copy}
        className="relative inline-flex h-11 items-center gap-2 overflow-hidden rounded-full border border-line px-4 text-sm text-muted transition-colors hover:border-fg/40 hover:text-fg"
        aria-live="polite"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? 'ok' : 'copy'}
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -14, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={`inline-flex items-center gap-2 ${copied ? 'text-accent-ink' : ''}`}
          >
            <Icon name={copied ? 'check' : 'copy'} size={15} />
            {copied ? 'Copié' : 'Copier'}
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  )
}

function Footer() {
  const time = useLocalTime('Indian/Antananarivo')

  return (
    <footer className="mt-28 flex flex-col gap-6 border-t border-line pt-8 text-sm text-muted md:mt-40 md:flex-row md:items-center md:justify-between">
      <p>© {new Date().getFullYear()} Roxann Boarlaza — conçu et codé à la main.</p>
      <div className="flex items-center gap-6">
        <span className="font-mono text-xs">
          Antananarivo · <span className="tabular-nums text-fg">{time}</span>
        </span>
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault()
            scrollToHash('#top')
          }}
          className="inline-flex items-center gap-1.5 hover:text-fg"
        >
          Haut de page
          <Icon name="arrowUpRight" size={14} className="-rotate-45" />
        </a>
      </div>
    </footer>
  )
}

function useLocalTime(timeZone) {
  const format = () => new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone }).format(new Date())
  const [time, setTime] = useState(format)
  useEffect(() => {
    const id = setInterval(() => setTime(format()), 15_000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return time
}
