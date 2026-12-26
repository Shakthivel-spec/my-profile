import { useState } from 'react'
import { motion } from 'framer-motion'
import Contact from '../components/Contact'
import ProjectArt from '../components/ProjectArt'
import ProjectDialog from '../components/ProjectDialog'
import { WorkCard } from '../components/SelectedWorks'
import { CLIENT_PROJECTS, PROJECTS, type Project } from '../data/profile'

const SPANS = ['md:col-span-7', 'md:col-span-5', 'md:col-span-5', 'md:col-span-7', 'md:col-span-4', 'md:col-span-4', 'md:col-span-4']

export default function WorkPage() {
  const [open, setOpen] = useState<Project | null>(null)
  return (
    <>
      <section className="bg-bg pb-16 pt-36 md:pb-24 md:pt-44">
        <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted">In22 Labs · Jan 2026 – Present</p>
          <h1 className="text-5xl font-light tracking-tight text-text-primary md:text-7xl">
            All <span className="font-display italic">work</span>
          </h1>
          <p className="mt-5 max-w-lg text-sm text-muted md:text-base">
            Seven e-governance, enterprise and AI systems, each owned from database design to production deployment.
          </p>

          <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
            {PROJECTS.map((p, i) => (
              <WorkCard key={p.id} project={p} index={i} span={SPANS[i]} onOpen={setOpen} />
            ))}
          </div>

          <div className="mt-24 md:mt-32">
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted">Divinfosys · Aug 2021 – Nov 2025</p>
            <h2 className="text-4xl font-light tracking-tight text-text-primary md:text-5xl">
              Client <span className="font-display italic">projects</span>
            </h2>
            <ul className="mt-10 divide-y divide-stroke border-y border-stroke">
              {CLIENT_PROJECTS.map((c, i) => (
                <motion.li
                  key={c.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.6, delay: (i % 4) * 0.05 }}
                  className="group grid grid-cols-[3rem_1fr] items-center gap-4 py-5 md:grid-cols-[4rem_1.2fr_1fr_1fr_4rem]"
                >
                  <span className="text-xs tabular-nums text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-2xl italic text-text-primary transition-transform duration-300 group-hover:translate-x-1 md:text-3xl">{c.title}</span>
                  <span className="col-start-2 text-sm text-muted md:col-start-auto">{c.desc}</span>
                  <span className="col-start-2 text-xs uppercase tracking-[0.2em] text-muted md:col-start-auto">{c.stack}</span>
                  <span className="hidden h-12 w-12 overflow-hidden rounded-full border border-stroke md:block">
                    <ProjectArt id={c.id} className="h-full w-full" />
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <ProjectDialog project={open} onClose={() => setOpen(null)} />
      <Contact />
    </>
  )
}
