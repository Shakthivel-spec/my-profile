import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { scrollToSection } from '../lib/gsap'

/** Go to a section of the home page: smooth-scroll if already there, otherwise change page and scroll once it has entered. */
export function useSectionNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  return useCallback(
    (id: string) => {
      if (pathname === '/' && scrollToSection(id)) return
      navigate('/', { state: { scrollTo: id } })
    },
    [navigate, pathname],
  )
}
