import { useLayoutEffect, useRef, useState } from 'react'
import { CLIENT_PROJECTS, PROFILE, type ClientProject } from '../data/profile'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/gsap'
import Modal from './Modal'
import Pill from './Pill'
import ProjectArt from './ProjectArt'
import { Arrow } from './SectionHeader'

const ROT = [-4, 3, -2, 5, 2, -5, 4, -3]
const COLUMNS = [CLIENT_PROJECTS.filter((_, i) => i % 2 === 0), CLIENT_PROJECTS.filter((_, i) => i % 2 === 1)]

function ClientCard({ p, i, onOpen }: { p: ClientProject; i: number; onOpen: (p: ClientProject) => void }) {
  return (
    <button
      type="button"
      onClick={() => onOpen(p)}
      aria-label={`${p.title}, ${p.tag}`}
      className="group relative aspect-square w-full max-w-[320px] overflow-hidden rounded-3xl border border-stroke bg-surface text-left shadow-2xl shadow-black/50 transition-transform duration-500 hover:scale-[1.04]"
      style={{ transform: `rotate(${ROT[i % ROT.length]}deg)` }}
    >
      <ProjectArt id={p.id} className="absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-110" />
      <div className="halftone pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/85 via-black/10 to-transparent p-4 md:p-6">
        <span className="self-start rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-text-primary/80 backdrop-blur-md md:text-xs">
          {p.tag}
        </span>
        <div>
          <p className="font-display text-2xl italic leading-tight text-text-primary md:text-4xl">{p.title}</p>
          <p className="mt-1 hidden text-xs text-muted sm:block md:text-sm">{p.desc}</p>
        </div>
      </div>
    </button>
  )
}

export default function Explorations() {
  const section = useRef<HTMLElement>(null)
  const content = useRef<HTMLDivElement>(null)
  const cols = useRef<(HTMLDivElement | null)[]>([])
  const [open, setOpen] = useState<ClientProject | null>(null)

  useLayoutEffect(() => {
    if (!section.current || !content.current) return
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: 'bottom bottom',
        pin: content.current,
        pinSpacing: false,
      })
      if (prefersReducedMotion()) return
      const [left, right] = cols.current
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: 1 },
      })
      tl.fromTo(left, { y: '15vh' }, { y: '-35vh', ease: 'none' }, 0)
      tl.fromTo(right, { y: '-10vh' }, { y: '12vh', ease: 'none' }, 0)
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section id="explorations" ref={section} className="relative min-h-[300vh] overflow-hidden bg-bg">
      <div ref={content} className="relative z-10 flex h-screen flex-col items-center justify-center px-6 text-center">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-stroke" />
          <span className="text-xs uppercase tracking-[0.3em] text-muted">Client Work</span>
          <span className="h-px w-8 bg-stroke" />
        </div>
        <h2 className="text-4xl font-light tracking-tight text-text-primary md:text-6xl lg:text-7xl">
          Client <span className="font-display italic">playground</span>
        </h2>
        <p className="mt-4 max-w-sm text-sm text-muted md:text-base">
          Eight builds for Divinfosys clients, 2021 – 2025: e-commerce, payments, automation, CRM and data tools.
        </p>
        <div className="mt-8">
          <Pill href={PROFILE.github} external>
            GitHub profile <Arrow up />
          </Pill>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-20">
        <div className="mx-auto grid h-full max-w-[1400px] grid-cols-2 gap-12 px-4 md:gap-40 md:px-10 lg:gap-[min(38vw,600px)]">
          {COLUMNS.map((items, c) => (
            <div
              key={c}
              ref={(el) => (cols.current[c] = el)}
              className={`flex flex-col gap-[22vh] ${c === 0 ? 'items-end pt-[40vh]' : 'items-start pt-[70vh]'}`}
            >
              {items.map((p, i) => (
                <div key={p.id} className="pointer-events-auto w-full max-w-[320px]">
                  <ClientCard p={p} i={i * 2 + c} onOpen={setOpen} />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Modal open={!!open} onClose={() => setOpen(null)} label={open?.title ?? 'Client project'}>
        {open && (
          <div className="grid md:grid-cols-2">
            <div className="relative aspect-square overflow-hidden rounded-t-3xl md:rounded-l-3xl md:rounded-tr-none">
              <ProjectArt id={open.id} className="h-full w-full" />
            </div>
            <div className="flex flex-col justify-center p-6 md:p-8">
              <p className="text-xs uppercase tracking-[0.3em] text-muted">{open.tag} · Divinfosys</p>
              <h3 className="mt-3 font-display text-4xl italic text-text-primary">{open.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-text-primary/85">{open.desc}</p>
              <p className="mt-6 text-xs uppercase tracking-[0.2em] text-muted">Scope</p>
              <p className="mt-1 text-sm text-text-primary/85">{open.stack}</p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  )
}
