import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)

export { gsap, ScrollTrigger }

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Smooth-scrolls the window to a section id ('top' scrolls to 0). Returns false if the id is not on the page. */
export function scrollToSection(id: string): boolean {
  const target = id === 'top' ? 0 : document.getElementById(id)
  if (target === null) return false
  gsap.to(window, {
    duration: prefersReducedMotion() ? 0 : 1.1,
    ease: 'power3.inOut',
    scrollTo: { y: target, autoKill: true },
    overwrite: true,
  })
  return true
}
