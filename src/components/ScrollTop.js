import { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { html } from '../lib/html.js';
import { Icon } from './Icons.js';
import { Ring } from './CircularProgress.js';

/** Back-to-top button whose ring is a live reading-progress indicator. */
export function ScrollTop() {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const [show, setShow] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setShow(y > 520));
  return html`<${AnimatePresence}>
    ${show && html`<${motion.button} key="top" type="button" className="totop glass" aria-label="Back to top"
      initial=${{ opacity: 0, scale: 0.8 }} animate=${{ opacity: 1, scale: 1 }} exit=${{ opacity: 0, scale: 0.8 }} whileHover=${{ y: -2 }} whileTap=${{ scale: 0.94 }}
      onClick=${() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}>
      <${Ring} progress=${progress} stroke=${6} className="ring" /><${Icon} name="up" className="arr" />
    <//>`}
  <//>`;
}
