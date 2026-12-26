import type { ReactNode } from 'react'
import { motion } from 'framer-motion'

const EASE = [0.76, 0, 0.24, 1] as const

/**
 * Route change: a dark curtain with the page name sweeps up over the old page, then lifts off the new one.
 * The page itself only fades (no transform or filter), so GSAP pinning inside it keeps working.
 */
export default function PageTransition({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.45 } }}
        exit={{ opacity: 0, transition: { duration: 0.35 } }}
      >
        {children}
      </motion.main>

      {/* Leaving: curtain rises from the bottom. */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-[70] origin-bottom bg-surface"
        initial={{ scaleY: 0 }}
        animate={{ scaleY: 0 }}
        exit={{ scaleY: 1, transition: { duration: 0.6, ease: EASE } }}
        aria-hidden="true"
      />
      {/* Arriving: curtain with the page name lifts off the top. */}
      <motion.div
        className="pointer-events-none fixed inset-0 z-[70] flex origin-top items-center justify-center bg-surface"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0, transition: { duration: 0.7, delay: 0.25, ease: EASE } }}
        exit={{ scaleY: 0 }}
        aria-hidden="true"
      >
        <motion.span
          className="font-display text-5xl italic text-text-primary md:text-7xl"
          initial={{ opacity: 1, y: 0 }}
          animate={{ opacity: 0, y: -30, transition: { duration: 0.4, delay: 0.1 } }}
        >
          {title}
        </motion.span>
        <span className="accent-gradient absolute bottom-0 left-0 h-[3px] w-full" />
      </motion.div>
    </>
  )
}
