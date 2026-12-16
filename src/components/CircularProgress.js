import { useEffect, useRef } from 'react';
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { html } from '../lib/html.js';

/** SVG ring whose arc length follows `progress` (a number or a MotionValue between 0 and 1). */
export function Ring({ progress, stroke = 9, className = "cp-svg" }) {
  const r = (100 - stroke) / 2;
  const shown = useTransform(progress, (v) => (v > 0.002 ? 1 : 0)); // avoid a stray mark at 0
  return html`<svg viewBox="0 0 100 100" className=${className} aria-hidden="true">
    <circle className="track" cx="50" cy="50" r=${r} strokeWidth=${stroke} />
    <${motion.circle} className="bar" cx="50" cy="50" r=${r} strokeWidth=${stroke} style=${{ pathLength: progress, opacity: shown, stroke: 'var(--accent)' }} />
  </svg>`;
}

/** Counts up to `value` while the ring fills; starts when scrolled into view. */
export function Stat({ value, suffix = '', label, caption }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduce = useReducedMotion();
  const p = useMotionValue(0);
  const text = useTransform(p, (v) => Math.round(v * value) + (v >= 0.999 ? suffix : ''));
  useEffect(() => {
    if (!inView) return undefined;
    if (reduce) { p.set(1); return undefined; }
    const c = animate(p, 1, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
    return () => c.stop();
  }, [inView, reduce]);
  return html`<${motion.div} ref=${ref} className="rg" initial=${{ opacity: 0, y: 28 }} whileInView=${{ opacity: 1, y: 0 }} viewport=${{ once: true, amount: 0.3 }} transition=${{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
    <div className="cp" role="img" aria-label=${value + suffix + ' ' + label}>
      <${Ring} progress=${p} />
      <${motion.span} className="cp-val" aria-hidden="true">${text}<//>
    </div>
    <b>${label}</b><small>${caption}</small>
  <//>`;
}

export const STATS = [
  { value: 5, suffix: '+', label: 'Years', caption: 'Since Aug 2021' },
  { value: 7, suffix: '', label: 'Systems', caption: 'At In22 Labs' },
  { value: 8, suffix: '', label: 'Client projects', caption: 'At Divinfosys' },
  { value: 4, suffix: '', label: 'Org levels', caption: 'NHM Finance reports' },
];

export function Stats() {
  return html`${STATS.map((s) => html`<${Stat} key=${s.label} ...${s} />`)}`;
}
