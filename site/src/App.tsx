import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Route, Routes, useLocation, Navigate } from 'react-router-dom'
import LoadingScreen from './components/LoadingScreen'
import Navbar from './components/Navbar'
import PageTransition from './components/PageTransition'
import { AppReadyContext } from './hooks/useAppReady'
import { ScrollTrigger } from './lib/gsap'
import Index from './pages/Index'
import ResumePage from './pages/ResumePage'
import WorkPage from './pages/WorkPage'

const TITLES: Record<string, string> = { '/': 'Home', '/work': 'Work', '/resume': 'Resume' }

export default function App() {
  const location = useLocation()
  const [isLoading, setIsLoading] = useState(true)
  const done = useCallback(() => setIsLoading(false), [])

  useEffect(() => {
    document.documentElement.style.overflow = isLoading ? 'hidden' : ''
    if (!isLoading) ScrollTrigger.refresh()
  }, [isLoading])

  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  useEffect(() => {
    const t = TITLES[location.pathname]
    document.title = t && t !== 'Home' ? `${t} · Shakthivel` : 'Shakthivel · Software Developer'
  }, [location.pathname])

  return (
    <AppReadyContext.Provider value={!isLoading}>
      <AnimatePresence>{isLoading && <LoadingScreen key="loader" onComplete={done} />}</AnimatePresence>
      <Navbar />
      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          window.scrollTo(0, 0)
          requestAnimationFrame(() => ScrollTrigger.refresh())
        }}
      >
        <PageTransition key={location.pathname} title={TITLES[location.pathname] ?? ''}>
          <Routes location={location}>
            <Route path="/" element={<Index />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </AppReadyContext.Provider>
  )
}
