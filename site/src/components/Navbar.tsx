import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { PROFILE } from '../data/profile'
import { useSectionNav } from '../hooks/useSectionNav'

type Link = { label: string; go: () => void; active: boolean }

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const goSection = useSectionNav()
  const [scrolled, setScrolled] = useState(false)
  const [inWork, setInWork] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll spy: "Work" is active while the work sections fill the middle of the screen.
  useEffect(() => {
    setInWork(false)
    if (pathname !== '/') return
    const targets = ['work', 'explorations'].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (!targets.length) return
    const visible = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)))
        setInWork(visible.size > 0)
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [pathname])

  const links: Link[] = [
    { label: 'Home', go: () => goSection('top'), active: pathname === '/' && !inWork },
    { label: 'Work', go: () => (pathname === '/work' ? undefined : goSection('work')), active: pathname === '/work' || inWork },
    { label: 'Resume', go: () => navigate('/resume'), active: pathname === '/resume' },
  ]

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
      <nav
        aria-label="Main"
        className={`inline-flex items-center rounded-full border border-white/10 bg-surface/80 px-2 py-2 backdrop-blur-md transition-shadow duration-300 ${scrolled ? 'shadow-md shadow-black/10' : ''}`}
      >
        <button
          type="button"
          onClick={() => goSection('top')}
          aria-label={`${PROFILE.name}, home`}
          className="group relative mr-1 h-9 w-9 shrink-0 rounded-full p-[1.5px] transition-transform duration-300 hover:scale-110"
          style={{ background: 'linear-gradient(90deg, #89AACC, #4E85BF)' }}
        >
          <span
            className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: 'linear-gradient(270deg, #89AACC, #4E85BF)' }}
            aria-hidden="true"
          />
          <span className="relative flex h-full w-full items-center justify-center rounded-full bg-bg font-display text-[13px] italic text-text-primary">
            {PROFILE.initial}
          </span>
        </button>

        <span className="mx-1 hidden h-5 w-px bg-stroke sm:block" aria-hidden="true" />

        {links.map((l) => (
          <button
            key={l.label}
            type="button"
            onClick={l.go}
            aria-current={l.active ? 'page' : undefined}
            className={`rounded-full px-3 py-1.5 text-xs transition-colors duration-300 sm:px-4 sm:py-2 sm:text-sm ${
              l.active ? 'bg-stroke/50 text-text-primary' : 'text-muted hover:bg-stroke/50 hover:text-text-primary'
            }`}
          >
            {l.label}
          </button>
        ))}

        <span className="mx-1 hidden h-5 w-px bg-stroke sm:block" aria-hidden="true" />

        <button type="button" onClick={() => goSection('contact')} className="group relative ml-1 rounded-full sm:ml-0">
          <span className="ring-hover accent-gradient-animated" aria-hidden="true" />
          <span className="relative z-[1] inline-flex items-center gap-1 rounded-full bg-surface px-3 py-1.5 text-xs text-text-primary backdrop-blur-md sm:px-4 sm:py-2 sm:text-sm">
            Say hi <span aria-hidden="true">↗</span>
          </span>
        </button>
      </nav>
    </header>
  )
}
