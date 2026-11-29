import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { SplitWords } from '../components/ui/SplitWords'
import { Button } from '../components/ui/Button'
import { Icon } from '../components/ui/Icon'
import { Sparkline } from '../components/Sparkline'
import { profile } from '../data/profile'
import { scrollToHash } from '../hooks/useSmoothScroll'
import portrait from '../assets/roxann.webp'

const ease = [0.16, 1, 0.3, 1]
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
})

export function Hero() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.94])

  return (
    <section ref={ref} id="top" className="relative min-h-[100svh] overflow-hidden pt-32 pb-16 md:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-10 size-[620px] rounded-full opacity-[0.13] blur-[120px]"
        style={{ background: 'var(--accent)' }}
      />

      <div className="relative mx-auto grid max-w-[1320px] gap-14 px-5 md:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <motion.p {...fadeUp(0.1)} className="mb-8 inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-surface/70 py-1.5 pl-2.5 pr-3.5 text-[13px] text-muted">
            <span className="pulse-dot relative size-2 rounded-full bg-accent" />
            {profile.availability}
          </motion.p>

          <h1 className="text-[clamp(3.4rem,10.5vw,8.6rem)] font-medium leading-[0.9] tracking-[-0.055em]">
            <SplitWords parts={[profile.firstName]} animateOnMount delay={0.2} className="block" />
            <SplitWords parts={[profile.lastName]} animateOnMount delay={0.32} className="block text-muted/90" />
          </h1>

          <p className="mt-8 max-w-xl text-2xl leading-snug tracking-tight sm:text-[1.7rem]">
            <SplitWords
              animateOnMount
              delay={0.55}
              stagger={0.035}
              parts={['Je construis des applications web — et je fais', { text: 'parler les données.', serif: true }]}
            />
          </p>

          <motion.div {...fadeUp(1)} className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-[0.14em] text-muted">
            <span>Full-stack · Data</span>
            <span className="inline-flex items-center gap-1.5">
              <Icon name="pin" size={13} />
              {profile.location}
            </span>
          </motion.div>

          <motion.div {...fadeUp(1.1)} className="mt-10 flex flex-wrap items-center gap-3">
            <Button
              href="#contact"
              icon={<Icon name="arrowUpRight" size={16} />}
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#contact')
              }}
            >
              Me contacter
            </Button>
            <Button
              href="#projects"
              variant="ghost"
              icon={<Icon name="arrowDown" size={16} />}
              onClick={(e) => {
                e.preventDefault()
                scrollToHash('#projects')
              }}
            >
              Voir mes projets
            </Button>
            <span className="mx-1 hidden h-6 w-px bg-line sm:block" />
            <SocialLink href={profile.links.github} label="GitHub" icon="github" />
            <SocialLink href={profile.links.linkedin} label="LinkedIn" icon="linkedin" />
          </motion.div>
        </div>

        <div className="lg:col-span-5 relative mx-auto w-full max-w-[440px] lg:max-w-none">
          <motion.div
            style={{ y: photoY, scale: photoScale }}
            initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0 round 28px)' }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0 0 0 round 28px)' }}
            transition={{ duration: 1.3, delay: 0.3, ease: [0.76, 0, 0.24, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-surface"
          >
            <motion.img
              src={portrait}
              alt="Portrait de Roxann Boarlaza"
              className="size-full object-cover object-top"
              initial={{ scale: 1.25 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.8, delay: 0.3, ease }}
              width="586"
              height="673"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 1.2, ease }}
            className="absolute -left-3 top-8 sm:-left-10 rounded-2xl border border-line bg-surface/90 px-4 py-3 font-mono text-[12px] leading-relaxed shadow-xl shadow-black/10 backdrop-blur-md"
          >
            <span className="text-muted">@</span>
            <span className="text-accent-ink">RestController</span>
            <br />
            <span className="text-muted">class</span> GraduateController
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.35, ease }}
            className="absolute -bottom-6 -right-2 w-[220px] sm:-right-8 rounded-2xl border border-line bg-surface/90 p-4 shadow-xl shadow-black/10 backdrop-blur-md"
          >
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-muted">
              <span>Qualité de l’air</span>
              <span className="text-accent-ink">5 villes</span>
            </div>
            <Sparkline className="mt-3 h-12 w-full" delay={1.6} />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          scrollToHash('#about')
        }}
        {...fadeUp(1.6)}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:flex"
      >
        Défiler
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute inset-x-0 top-0 h-1/2 bg-fg"
            animate={reduce ? undefined : { y: ['-100%', '200%'] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </motion.a>
    </section>
  )
}

function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-fg/40 hover:text-fg"
    >
      <Icon name={icon} size={18} />
    </a>
  )
}
