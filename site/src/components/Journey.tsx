import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { EXPERIENCE } from '../data/profile'
import Pill from './Pill'
import SectionHeader, { Arrow } from './SectionHeader'

function Monogram({ text, i }: { text: string; i: number }) {
  const letters = text.split(/\s+/).map((w) => w[0]).join('').slice(0, 2)
  return (
    <span
      className="relative flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-stroke sm:h-20 sm:w-28 sm:rounded-full"
      style={{ background: `radial-gradient(circle at ${30 + i * 15}% 30%, #4E85BF55, #0d0d0d 70%)` }}
      aria-hidden="true"
    >
      <span className="font-display text-2xl italic text-text-primary sm:text-3xl">{letters}</span>
    </span>
  )
}

export default function Journey() {
  const navigate = useNavigate()
  return (
    <section id="journey" className="bg-bg py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader
          eyebrow="Experience"
          title={<>Career <span className="font-display italic">journey</span></>}
          sub="From running a distribution business to building e-governance and AI systems."
          action={<Pill onClick={() => navigate('/resume')}>Full resume <Arrow /></Pill>}
        />
        <ul className="flex flex-col gap-4">
          {EXPERIENCE.map((e, i) => (
            <motion.li
              key={e.org}
              initial={{ opacity: 0, x: i % 2 ? 40 : -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: [0.25, 0.1, 0.25, 1] }}
              className="group flex items-center gap-4 rounded-[40px] border border-stroke bg-surface/30 p-4 transition-colors duration-300 hover:bg-surface sm:gap-6 sm:rounded-full"
            >
              <Monogram text={e.org} i={i} />
              <div className="min-w-0 flex-1">
                <p className="text-base text-text-primary sm:truncate transition-transform duration-300 group-hover:translate-x-1 md:text-lg">
                  {e.role} <span className="text-muted">·</span> <span className="font-display italic">{e.org}</span>
                </p>
                <p className="mt-1 hidden text-sm text-muted md:block">{e.note}</p>
              </div>
              <div className="hidden shrink-0 text-right sm:block">
                <p className="text-xs uppercase tracking-[0.2em] text-muted">{e.place}</p>
                <p className="mt-1 text-sm text-text-primary/80">{e.dates}</p>
              </div>
              <span className="pr-2 text-xs text-muted sm:hidden">{e.dates.replace(/[A-Za-z]{3} /g, '')}</span>
            </motion.li>
          ))}
        </ul>
        <div className="mt-8 flex justify-center md:hidden">
          <Pill onClick={() => navigate('/resume')}>Full resume <Arrow /></Pill>
        </div>
      </div>
    </section>
  )
}
