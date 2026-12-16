import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { html } from '../lib/html.js';
import { ANIMATIONS, loadAnim, loadLib } from '../lib/lottie.js';
import { LoadingDots, OrbitLoader } from './OrbitLoader.js';

/* Real load progress: each task adds its weight when it actually finishes. */
const TASKS = [
  { id: 'ui', w: 12, wait: 'Starting interface' },
  { id: 'fonts', w: 16, wait: 'Loading fonts' },
  { id: 'engine', w: 18, wait: 'Preparing animation engine' },
  ...ANIMATIONS.map((n) => ({ id: 'a-' + n, w: 6, wait: 'Fetching animations' })),
  { id: 'page', w: 24, wait: 'Waiting for page assets' },
];

function useLoadProgress() {
  const value = useMotionValue(0);
  const [done, setDone] = useState(() => new Set());
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let alive = true;
    const mark = (id) => alive && setDone((s) => (s.has(id) ? s : new Set(s).add(id)));
    mark('ui');
    const timeout = (ms) => new Promise((r) => setTimeout(r, ms));
    Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), timeout(2500)]).then(() => mark('fonts'));
    loadLib().catch(() => null).then(() => mark('engine'));
    ANIMATIONS.forEach((n) => loadAnim(n).catch(() => null).then(() => mark('a-' + n)));
    if (document.readyState === 'complete') mark('page');
    else window.addEventListener('load', () => mark('page'), { once: true });
    const failsafe = setTimeout(() => alive && setFinished(true), 6000); // never trap the visitor on the splash
    return () => { alive = false; clearTimeout(failsafe); };
  }, []);

  const pending = TASKS.find((t) => !done.has(t.id));
  const target = finished ? 100 : TASKS.reduce((sum, t) => sum + (done.has(t.id) ? t.w : 0), 0);
  useEffect(() => {
    const c = animate(value, target, { duration: 0.55, ease: 'easeOut' });
    return () => c.stop();
  }, [target]);

  return { value, label: pending && !finished ? pending.wait : 'Ready', complete: target >= 100 };
}

function SjLogo({ progress, reduce }) {
  const arc = useTransform(progress, (v) => v / 100);
  const draw = (delay) => (reduce ? { initial: { pathLength: 1 } } : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: 0.9, delay, ease: 'easeInOut' } });
  return html`<div className="sj" style=${{ '--s': '132px' }}>
    <span className="sj-glow"></span>
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" style=${{ animation: 'spin 6s linear infinite' }}>
      <circle cx="60" cy="60" r="58" stroke="#a78bfa" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="34 330" strokeLinecap="round" />
    </svg>
    <svg viewBox="0 0 120 120" fill="none" className="ring-prog" aria-hidden="true" style=${{ filter: 'drop-shadow(0 0 5px rgba(167,139,250,.55))' }}>
      <circle cx="60" cy="60" r="52" stroke="rgba(167,139,250,.16)" strokeWidth="4" />
      <${motion.circle} cx="60" cy="60" r="52" stroke="#a78bfa" strokeWidth="4" strokeLinecap="round" style=${{ pathLength: arc }} />
    </svg>
    <svg viewBox="0 0 100 100" fill="none" aria-hidden="true" style=${{ width: '56%', height: '56%', position: 'relative' }}>
      <defs><linearGradient id="sjg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e9d5ff" /><stop offset="1" stopColor="#8b5cf6" /></linearGradient></defs>
      <${motion.path} d="M47 33C47 22 18 22 18 37C18 51 47 47 47 63C47 78 16 78 16 64" stroke="url(#sjg)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" ...${draw(0.15)} />
      <${motion.path} d="M66 28H90M80 28V62C80 79 58 80 55 65" stroke="url(#sjg)" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" ...${draw(0.6)} />
    </svg>
  </div>`;
}

export function Splash() {
  const reduce = useReducedMotion();
  const { value, label, complete } = useLoadProgress();
  const [minTime, setMinTime] = useState(false);
  const [gone, setGone] = useState(false);
  const [open, setOpen] = useState(!document.documentElement.classList.contains('app-ready'));
  const pct = useTransform(value, (v) => Math.round(v));
  const bar = useTransform(value, (v) => v / 100);

  useEffect(() => { const t = setTimeout(() => setMinTime(true), reduce ? 400 : 1500); return () => clearTimeout(t); }, [reduce]);
  const leave = () => {
    setOpen(false);
    setTimeout(() => { setGone(true); finish(); }, 1100); // safety net if the exit animation is ever skipped
  };
  useEffect(() => { if (complete && minTime) { const t = setTimeout(leave, 250); return () => clearTimeout(t); } return undefined; }, [complete, minTime]);

  const finish = () => {
    document.documentElement.classList.remove('locked');
    if (window.__appReady) window.__appReady();
  };
  useEffect(() => { if (!open) window.dispatchEvent(new Event('app:ready')); }, [open]);

  if (gone) return null;
  return html`<${AnimatePresence} onExitComplete=${finish}>
    ${open && html`<${motion.div} key="splash" className="splash" role="status" aria-live="polite" aria-label="Loading portfolio"
      initial=${{ opacity: 1, scale: 1, filter: 'blur(0px)' }} animate=${{ opacity: 1, scale: 1, filter: 'blur(0px)' }} exit=${{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }} transition=${{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}>
      <button type="button" className="splash-skip glass" onClick=${leave}>Skip</button>
      <div className="splash-stage">
        <${OrbitLoader} size="lg"><${SjLogo} progress=${value} reduce=${reduce} /><//>
        <div className="splash-meta">
          <div className="splash-pct"><${motion.span}>${pct}<//><small>%</small></div>
          <div className="splash-label"><span>${label}</span><${LoadingDots} /></div>
          <div className="splash-bar" aria-hidden="true"><${motion.b} style=${{ scaleX: bar }} /></div>
        </div>
      </div>
    <//>`}
  <//>`;
}
