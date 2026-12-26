import type { ReactNode } from 'react'

type Props = {
  children: ReactNode
  variant?: 'solid' | 'outline' | 'ghost'
  href?: string
  onClick?: () => void
  className?: string
  external?: boolean
  ariaLabel?: string
}

/**
 * Rounded pill with the accent gradient ring on hover.
 * solid: light fill that flips to dark; outline: stroke border that gives way to the ring; ghost: surface pill (nav, "View all").
 */
export default function Pill({ children, variant = 'ghost', href, onClick, className = '', external, ariaLabel }: Props) {
  const inner =
    variant === 'solid'
      ? 'bg-text-primary text-bg group-hover:bg-bg group-hover:text-text-primary'
      : variant === 'outline'
        ? 'border-2 border-stroke bg-bg text-text-primary group-hover:border-transparent'
        : 'border border-stroke bg-surface text-text-primary group-hover:border-transparent'
  const pad = variant === 'ghost' ? 'px-5 py-2.5' : 'px-7 py-3.5'

  const content = (
    <>
      <span className="ring-hover accent-gradient-animated" aria-hidden="true" />
      <span className={`relative z-[1] inline-flex items-center gap-2 rounded-full text-sm transition-colors duration-300 ${pad} ${inner}`}>
        {children}
      </span>
    </>
  )
  const cls = `group relative inline-flex rounded-full transition-transform duration-300 hover:scale-105 ${className}`

  if (href) {
    return (
      <a href={href} className={cls} aria-label={ariaLabel} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {content}
      </a>
    )
  }
  return (
    <button type="button" onClick={onClick} className={cls} aria-label={ariaLabel}>
      {content}
    </button>
  )
}
