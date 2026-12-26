import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { PROJECTS, type Project } from '../data/profile'
import Pill from './Pill'
import ProjectArt from './ProjectArt'
import ProjectDialog from './ProjectDialog'
import SectionHeader, { Arrow } from './SectionHeader'

const FEATURED = PROJECTS.slice(0, 4)
const SPANS = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7']

export function WorkCard({ project, index, span = '', onOpen }: { project: Project; index: number; span?: string; onOpen: (p: Project) => void }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`View ${project.title}`}
      className={`group relative aspect-[4/3] overflow-hidden rounded-3xl border border-stroke bg-surface text-left md:aspect-auto md:h-[440px] ${span}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay: (index % 2) * 0.12, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <ProjectArt id={project.id} className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out group-hover:scale-105" />
      <div className="halftone pointer-events-none absolute inset-0 opacity-20 mix-blend-multiply" aria-hidden="true" />

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16 md:p-7">
        <div>
          <p className="text-[11px] uppercase tracking-[0.25em] text-muted">{String(index + 1).padStart(2, '0')} · {project.tag}</p>
          <p className="mt-1 text-lg text-text-primary md:text-xl">{project.title}</p>
        </div>
      </div>

      <div className="absolute inset-0 flex items-center justify-center bg-bg/70 opacity-0 backdrop-blur-lg transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
        <span className="accent-gradient-animated relative rounded-full p-[2px]">
          <span className="block rounded-full bg-white px-6 py-3 text-sm text-black">
            View — <span className="font-display text-base italic">{project.title}</span>
          </span>
        </span>
      </div>
    </motion.button>
  )
}

export default function SelectedWorks() {
  const navigate = useNavigate()
  const [open, setOpen] = useState<Project | null>(null)

  return (
    <section id="work" className="bg-bg py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Selected Work"
          title={<>Featured <span className="font-display italic">projects</span></>}
          sub="Systems I build and ship at In22 Labs, from database design to production."
          action={
            <Pill onClick={() => navigate('/work')}>
              View all work <Arrow />
            </Pill>
          }
        />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {FEATURED.map((p, i) => (
            <WorkCard key={p.id} project={p} index={i} span={SPANS[i]} onOpen={setOpen} />
          ))}
        </div>
        <div className="mt-8 flex justify-center md:hidden">
          <Pill onClick={() => navigate('/work')}>View all work <Arrow /></Pill>
        </div>
      </div>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
    </section>
  )
}
