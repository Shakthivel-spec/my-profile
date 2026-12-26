import type { Project } from '../data/profile'
import Modal from './Modal'
import ProjectArt from './ProjectArt'

export default function ProjectDialog({ project, onClose }: { project: Project | null; onClose: () => void }) {
  return (
    <Modal open={!!project} onClose={onClose} label={project?.title ?? 'Project'}>
      {project && (
        <>
          <div className="relative aspect-[16/8] overflow-hidden rounded-t-3xl">
            <ProjectArt id={project.id} className="h-full w-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
          </div>
          <div className="px-6 pb-8 md:px-10">
            <p className="text-xs uppercase tracking-[0.3em] text-muted">{project.tag} · In22 Labs</p>
            <h3 className="mt-3 font-display text-4xl italic text-text-primary md:text-5xl">{project.title}</h3>
            <p className="mt-2 text-sm text-muted">{project.subtitle}</p>
            <ul className="mt-6 space-y-3">
              {project.points.map((p) => (
                <li key={p} className="flex gap-3 text-sm leading-relaxed text-text-primary/85">
                  <span className="accent-gradient mt-2 h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded-full border border-stroke px-3 py-1 text-xs text-muted">{t}</span>
              ))}
            </div>
          </div>
        </>
      )}
    </Modal>
  )
}
