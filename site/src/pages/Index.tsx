import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Contact from '../components/Contact'
import Explorations from '../components/Explorations'
import Hero from '../components/Hero'
import Journey from '../components/Journey'
import SelectedWorks from '../components/SelectedWorks'
import Stats from '../components/Stats'
import { scrollToSection } from '../lib/gsap'

export default function Index() {
  const location = useLocation()
  const navigate = useNavigate()

  // Arrived from another page with a section to show (e.g. "Work" from the resume page).
  useEffect(() => {
    const id = (location.state as { scrollTo?: string } | null)?.scrollTo
    if (!id) return
    const t = setTimeout(() => {
      scrollToSection(id)
      navigate('.', { replace: true, state: null })
    }, 700)
    return () => clearTimeout(t)
  }, [location.state, navigate])

  return (
    <>
      <Hero />
      <SelectedWorks />
      <Journey />
      <Explorations />
      <Stats />
      <Contact />
    </>
  )
}
