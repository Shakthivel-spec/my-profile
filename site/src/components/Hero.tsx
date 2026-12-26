import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { PROFILE } from '../data/profile'
import { useAppReady } from '../hooks/useAppReady'
import { useSectionNav } from '../hooks/useSectionNav'
import { gsap, prefersReducedMotion } from '../lib/gsap'
import BgVideo from './BgVideo'
import Pill from './Pill'

export default function Hero() {
  const ready = useAppReady()
  const goSection = useSectionNav()
  const root = useRef<HTMLElement>(null)
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % PROFILE.roles.length), 2000)
    return () => clearInterval(id)
  }, [])

  useLayoutEffect(() => {
    if (!ready || prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.fromTo('.name-reveal', { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1.2, delay: 0.1 }, 0)
      tl.fromTo(
        '.blur-in',
        { opacity: 0, filter: 'blur(10px)', y: 20 },
        { opacity: 1, filter: 'blur(0px)', y: 0, duration: 1, stagger: 0.1, delay: 0.3, clearProps: 'filter' },
        0,
      )
    }, root)
    return () => ctx.revert()
  }, [ready])

  return (
    <section id="top" ref={root} className="relative flex h-[100svh] min-h-[640px] items-center justify-center overflow-hidden bg-bg">
      <BgVideo />
      <div className="absolute inset-0 bg-black/20" aria-hidden="true" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-bg to-transparent" aria-hidden="true" />

      <div className={`relative z-10 flex flex-col items-center px-6 text-center ${ready ? '' : 'invisible'}`}>
        <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-white/70">
          <span className="hidden sm:inline">{PROFILE.title} · </span>Portfolio &rsquo;26
        </p>
        <h1 className="name-reveal mb-6 font-display text-6xl italic leading-[0.9] tracking-tight text-text-primary md:text-8xl lg:text-9xl">
          {PROFILE.name}
        </h1>
        <p className="blur-in mb-4 text-base text-text-primary/80 md:text-lg">
          A{' '}
          <span key={roleIndex} className="inline-block animate-role-fade-in font-display text-xl italic text-text-primary md:text-2xl">
            {PROFILE.roles[roleIndex]}
          </span>{' '}
          developer based in {PROFILE.city}.
        </p>
        <p className="blur-in mb-12 max-w-md text-sm text-muted md:text-base">{PROFILE.summary}</p>
        <div className="blur-in inline-flex flex-wrap justify-center gap-4">
          <Pill variant="solid" onClick={() => goSection('work')}>
            See Works
          </Pill>
          <Pill variant="outline" onClick={() => goSection('contact')}>
            Reach out...
          </Pill>
        </div>
      </div>

      <button
        type="button"
        onClick={() => goSection('work')}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3"
        aria-label="Scroll to work"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-muted">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-stroke">
          <span className="absolute left-0 top-0 h-1/2 w-full animate-scroll-down bg-text-primary/80" />
        </span>
      </button>
    </section>
  )
}
