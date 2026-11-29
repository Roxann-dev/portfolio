import { Magnetic } from './Magnetic'

const styles = {
  primary: 'bg-accent text-on-accent hover:shadow-[0_0_0_6px_color-mix(in_oklab,var(--accent)_25%,transparent)]',
  ghost: 'border border-line text-fg hover:border-fg/40 hover:bg-surface',
}

export function Button({ href, variant = 'primary', icon, children, magnetic = true, className = '', ...rest }) {
  const el = (
    <a
      href={href}
      className={`group inline-flex items-center gap-2.5 rounded-full px-5 py-3 text-sm font-medium transition-[box-shadow,background-color,border-color] duration-300 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
      {icon && (
        <span className="relative grid size-4 place-items-center overflow-hidden">
          <span className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-[140%]">{icon}</span>
          <span className="absolute translate-y-[140%] transition-transform duration-500 ease-out-expo group-hover:translate-y-0">{icon}</span>
        </span>
      )}
    </a>
  )
  return magnetic ? <Magnetic strength={0.25}>{el}</Magnetic> : el
}
