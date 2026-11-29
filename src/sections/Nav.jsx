import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { Icon } from '../components/ui/Icon'
import { profile } from '../data/profile'
import { scrollToHash } from '../hooks/useSmoothScroll'
import { useActiveSection } from '../hooks/useActiveSection'

const links = [
  { id: 'about', label: 'À propos' },
  { id: 'projects', label: 'Projets' },
  { id: 'skills', label: 'Compétences' },
  { id: 'journey', label: 'Parcours' },
  { id: 'contact', label: 'Contact' },
]
const ids = links.map((l) => l.id)

export function Nav({ theme, onToggleTheme }) {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(ids)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(y > prev && y > 400 && !menuOpen)
  })

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
  }, [menuOpen])

  const go = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollToHash(`#${id}`)
  }

  return (
    <>
      <motion.header
        animate={{ y: hidden ? '-110%' : 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 md:px-10 transition-[background-color,border-color,backdrop-filter] duration-500 border-b ${
            scrolled ? 'border-line/70 bg-bg/75 backdrop-blur-xl' : 'border-transparent'
          }`}
        >
          <a href="#top" onClick={(e) => go(e, 'top')} className="flex items-baseline gap-1 text-lg font-medium tracking-tight" aria-label="Retour en haut">
            <span className="font-serif text-2xl italic text-accent-ink">rb</span>
            <span className="hidden sm:inline text-muted text-sm">/ Roxann Boarlaza</span>
          </a>

          <nav className="hidden md:block" aria-label="Navigation principale">
            <ul className="flex items-center gap-1 rounded-full border border-line bg-surface/60 p-1">
              {links.map((l) => (
                <li key={l.id} className="relative">
                  {active === l.id && (
                    <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-surface-2" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => go(e, l.id)}
                    className={`relative block rounded-full px-4 py-1.5 text-sm transition-colors ${active === l.id ? 'text-fg' : 'text-muted hover:text-fg'}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <CvMenu />
            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden grid size-10 place-items-center rounded-full border border-line"
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
            >
              <span className="relative block h-3 w-4">
                <span className={`absolute left-0 h-px w-4 bg-fg transition-all duration-300 ${menuOpen ? 'top-1.5 rotate-45' : 'top-0.5'}`} />
                <span className={`absolute left-0 h-px w-4 bg-fg transition-all duration-300 ${menuOpen ? 'top-1.5 -rotate-45' : 'top-2.5'}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-bg px-5 pt-28 md:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="space-y-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a href={`#${l.id}`} onClick={(e) => go(e, l.id)} className="flex items-baseline gap-4 py-2 text-5xl font-medium tracking-tight">
                    <span className="font-mono text-xs text-muted">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-12 flex gap-3">
              {profile.cv.map((cv) => (
                <a key={cv.href} href={cv.href} download className="rounded-full border border-line px-4 py-2 text-sm">
                  {cv.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function ThemeToggle({ theme, onToggle }) {
  const isDark = theme === 'dark'
  return (
    <button
      onClick={onToggle}
      className="relative grid size-10 place-items-center overflow-hidden rounded-full border border-line text-muted hover:text-fg transition-colors"
      aria-label={isDark ? 'Passer au thème clair' : 'Passer au thème sombre'}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 18, rotate: -45, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 45, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Icon name={isDark ? 'sun' : 'moon'} size={17} />
        </motion.span>
      </AnimatePresence>
    </button>
  )
}

function CvMenu() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!open) return
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false)
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <div ref={ref} className="relative hidden sm:block">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="menu"
        className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-bg transition-transform active:scale-95"
      >
        <Icon name="download" size={15} />
        CV
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 mt-2 w-56 origin-top-right rounded-2xl border border-line bg-surface p-1.5 shadow-2xl shadow-black/20"
          >
            {profile.cv.map((cv) => (
              <a
                key={cv.href}
                role="menuitem"
                href={cv.href}
                download
                onClick={() => setOpen(false)}
                className="flex items-center justify-between rounded-xl px-3 py-2.5 text-sm hover:bg-surface-2"
              >
                {cv.label}
                <span className="font-mono text-[11px] text-muted">PDF</span>
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
