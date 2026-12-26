import { motion } from 'framer-motion'
import Contact from '../components/Contact'
import Pill from '../components/Pill'
import { reveal } from '../components/SectionHeader'
import { AWARDS, CERTIFICATIONS, EXPERIENCE, PROFILE, SKILLS } from '../data/profile'

export default function ResumePage() {
  return (
    <>
      <section className="bg-bg pb-16 pt-36 md:pb-24 md:pt-44">
        <div className="mx-auto max-w-[1000px] px-6 md:px-10">
          <motion.div {...reveal} className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted">{PROFILE.title} · {PROFILE.city}, India</p>
              <h1 className="font-display text-6xl italic leading-[0.9] tracking-tight text-text-primary md:text-8xl">{PROFILE.name}</h1>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted md:text-base">
                Software Developer with 5+ years of experience in PHP / Laravel, Node.js, React and React Native. I build and ship
                e-governance, enterprise and AI systems at In22 Labs in Chennai, and before that built Laravel and React
                applications for clients at Divinfosys in Madurai.
              </p>
            </div>
            <div className="shrink-0">
              <Pill variant="solid" href={PROFILE.resumePdf} external>
                Download PDF <span aria-hidden="true">↓</span>
              </Pill>
            </div>
          </motion.div>

          <div className="mt-20">
            <h2 className="mb-8 text-xs uppercase tracking-[0.3em] text-muted">Experience &amp; education</h2>
            <ol className="relative border-l border-stroke">
              {EXPERIENCE.map((e, i) => (
                <motion.li
                  key={e.org}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.7, delay: i * 0.05 }}
                  className="relative pb-12 pl-8 last:pb-0"
                >
                  <span className="accent-gradient absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full" aria-hidden="true" />
                  <p className="text-xs uppercase tracking-[0.2em] text-muted">{e.dates}</p>
                  <h3 className="mt-2 text-xl text-text-primary md:text-2xl">
                    {e.role} <span className="text-muted">·</span> <span className="font-display italic">{e.org}</span>
                  </h3>
                  <p className="mt-1 text-sm text-muted">{e.place}</p>
                  <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-primary/80">{e.note}</p>
                </motion.li>
              ))}
            </ol>
          </div>

          <div className="mt-20 grid gap-6 md:grid-cols-2">
            {SKILLS.map((g, i) => (
              <motion.div
                key={g.group}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: (i % 2) * 0.08 }}
                className="rounded-3xl border border-stroke bg-surface/40 p-6"
              >
                <h3 className="font-display text-2xl italic text-text-primary">{g.group}</h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((s) => (
                    <span key={s} className="rounded-full border border-stroke px-3 py-1 text-xs text-text-primary/80">{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {[
              { h: 'Certifications', items: CERTIFICATIONS },
              { h: 'Awards', items: AWARDS },
            ].map((b) => (
              <motion.div key={b.h} {...reveal} className="rounded-3xl border border-stroke bg-surface/40 p-6">
                <h3 className="font-display text-2xl italic text-text-primary">{b.h}</h3>
                <ul className="mt-4 space-y-2">
                  {b.items.map((x) => (
                    <li key={x} className="text-sm text-text-primary/80">{x}</li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Contact />
    </>
  )
}
