import { useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/profile'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import BgVideo from './BgVideo'
import Pill from './Pill'
import { reveal } from './SectionHeader'

const MARQUEE = Array.from({ length: 10 }, () => 'BUILDING THE FUTURE • ').join('')
const SOCIALS = [
  { label: 'LinkedIn', href: PROFILE.linkedin },
  { label: 'GitHub', href: PROFILE.github },
  { label: 'Resume PDF', href: PROFILE.resumePdf },
]

export default function Contact() {
  const track = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    if (!track.current || prefersReducedMotion()) return
    const tween = gsap.to(track.current, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 })
    return () => {
      tween.kill()
    }
  }, [])

  return (
    <section id="contact" className="relative overflow-hidden bg-bg pb-8 pt-16 md:pb-12 md:pt-20">
      <BgVideo flip />
      <div className="absolute inset-0 bg-black/60" aria-hidden="true" />
      <div className="absolute left-0 right-0 top-0 h-40 bg-gradient-to-b from-bg to-transparent" aria-hidden="true" />

      <div className="relative z-10">
        <div className="overflow-hidden whitespace-nowrap py-4" aria-hidden="true">
          <div ref={track} className="inline-flex">
            {[0, 1].map((k) => (
              <span key={k} className="font-display text-6xl italic text-text-primary/15 md:text-8xl lg:text-9xl">
                {MARQUEE}
              </span>
            ))}
          </div>
        </div>

        <motion.div {...reveal} className="mx-auto mt-12 flex max-w-[1200px] flex-col items-center px-6 text-center md:mt-20">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-muted">Contact</p>
          <h2 className="text-5xl font-light tracking-tight text-text-primary md:text-7xl">
            Let&rsquo;s build <span className="font-display italic">together</span>
          </h2>
          <p className="mt-5 max-w-md text-sm text-muted md:text-base">
            Open to full-stack developer roles and projects. Email reaches me directly.
          </p>
          <div className="mt-10">
            <Pill variant="solid" href={`mailto:${PROFILE.email}`}>
              {PROFILE.email} <span aria-hidden="true">↗</span>
            </Pill>
          </div>
        </motion.div>

        <div className="mx-auto mt-24 flex max-w-[1200px] flex-col items-center justify-between gap-6 border-t border-white/10 px-6 pt-8 md:mt-32 md:flex-row md:px-10 lg:px-16">
          <ul className="flex flex-wrap items-center justify-center gap-6">
            {SOCIALS.map((s) => (
              <li key={s.label}>
                <a href={s.href} target="_blank" rel="noreferrer" className="text-sm text-muted transition-colors hover:text-text-primary">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="flex items-center gap-3 text-sm text-text-primary/80">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
            </span>
            Open to roles &amp; projects
          </p>
          <p className="text-xs text-muted">© {new Date().getFullYear()} {PROFILE.name} · {PROFILE.city}, India</p>
        </div>
      </div>
    </section>
  )
}
