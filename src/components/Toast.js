import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { html } from '../lib/html.js';
import { dismissToast, toastStore, useStore } from '../lib/store.js';
import { Icon } from './Icons.js';
import { LottiePlayer } from './LottiePlayer.js';

function ToastItem({ t }) {
  const [paused, setPaused] = useState(false);
  const remaining = useRef(t.duration);
  const startedAt = useRef(0);
  const timer = useRef(0);
  const run = () => { startedAt.current = performance.now(); timer.current = setTimeout(() => dismissToast(t.id), remaining.current); };
  const halt = () => { clearTimeout(timer.current); remaining.current -= performance.now() - startedAt.current; };
  useEffect(() => { run(); return () => clearTimeout(timer.current); }, []);
  const pause = () => { if (!paused) { halt(); setPaused(true); } };
  const resume = () => { if (paused) { run(); setPaused(false); } };

  return html`<${motion.div} layout className=${'toast ' + t.type + (paused ? ' paused' : '')} role=${t.type === 'error' ? 'alert' : 'status'}
    initial=${{ opacity: 0, x: 56, scale: 0.96 }} animate=${{ opacity: 1, x: 0, scale: 1 }} exit=${{ opacity: 0, x: 56, scale: 0.96, transition: { duration: 0.2 } }}
    transition=${{ type: 'spring', stiffness: 420, damping: 34 }}
    onMouseEnter=${pause} onMouseLeave=${resume} onFocus=${pause} onBlur=${resume}>
    <span className="toast-ic">
      ${t.type === 'info' ? html`<${Icon} name="info" />` : html`<${LottiePlayer} name=${t.type === 'error' ? 'error' : 'success'} />`}
    </span>
    <div><b>${t.title}</b>${t.message && html`<p>${t.message}</p>`}</div>
    <button type="button" className="toast-x" aria-label="Dismiss notification" onClick=${() => dismissToast(t.id)}><${Icon} name="x" /></button>
    <span className="toast-bar" style=${{ animationDuration: t.duration + 'ms' }} aria-hidden="true"></span>
  <//>`;
}

export function ToastViewport() {
  const list = useStore(toastStore);
  return html`<section className="toasts" aria-label="Notifications">
    <${AnimatePresence} initial=${false}>${list.map((t) => html`<${ToastItem} key=${t.id} t=${t} />`)}<//>
  </section>`;
}
