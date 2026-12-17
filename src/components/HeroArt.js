import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { html } from '../lib/html.js';
import { PROJECTS } from '../data/projects.js';
import { Icon } from './Icons.js';
import { LottiePlayer } from './LottiePlayer.js';

// Background slides: one per project, built from the resume data (title, tag, stack). No invented screenshots.
const IDS = ['hrms', 'nhm-finance', 'nhm-hmis', 'tn-fd', 'tender'];
const SLIDES = IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
const DELAY = 4200;

/** Hero stage: project slides slide by themselves in the background while the coding Lottie plays in front. */
export function HeroArt() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false); // user pause button
  const [hold, setHold] = useState(false); // hover / focus
  const [visible, setVisible] = useState(true);
  const [onSlide, setOnSlide] = useState(true); // the showcase reports which chapter is showing
  const root = useRef(null);
  const go = (n) => { setDir(n > i ? 1 : -1); setI(n); };
  const running = !reduce && !paused && !hold && visible && onSlide;

  useEffect(() => {
    if (!('IntersectionObserver' in window) || !root.current) return undefined;
    const io = new IntersectionObserver((es) => setVisible(es[0].isIntersecting), { threshold: 0.2 });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const f = (e) => setOnSlide(e.detail === 0);
    window.addEventListener('showcase:slide', f);
    return () => window.removeEventListener('showcase:slide', f);
  }, []);
  useEffect(() => {
    if (!running) return undefined;
    const t = setTimeout(() => { setDir(1); setI((n) => (n + 1) % SLIDES.length); }, DELAY);
    return () => clearTimeout(t);
  }, [running, i]);

  const s = SLIDES[i];
  const x = reduce ? 0 : 70;
  return html`<div className="stage" ref=${root} onMouseEnter=${() => setHold(true)} onMouseLeave=${() => setHold(false)} onFocus=${() => setHold(true)} onBlur=${() => setHold(false)}
    role="group" aria-roledescription="carousel" aria-label="Selected projects">
    <div className="stage-slides" aria-live=${running ? 'off' : 'polite'}>
      <${AnimatePresence} initial=${false} custom=${dir} mode="popLayout">
        <${motion.div} key=${s.id} className=${'slide s' + (i % 5)} custom=${dir}
          variants=${{ enter: (d) => ({ x: d * x, opacity: 0 }), center: { x: 0, opacity: 1 }, leave: (d) => ({ x: -d * x, opacity: 0 }) }}
          initial="enter" animate="center" exit="leave" transition=${{ duration: reduce ? 0.01 : 0.7, ease: [0.16, 1, 0.3, 1] }}>
          <span className="sl-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
          <div className="sl-bars" aria-hidden="true">${s.tech.slice(0, 4).map((t, k) => html`<i key=${t} style=${{ '--k': k }}>${t}</i>`)}</div>
          <div className="sl-top"><span>${s.tag}</span><span>${i + 1} / ${SLIDES.length}</span></div>
          <div className="sl-bot"><b>${s.title}</b><small>${s.subtitle}</small></div>
        <//>
      <//>
    </div>
    <div className="stage-front">
      <${LottiePlayer} name="coding" loop still=${125} label="Animation of code being typed into an editor window" />
    </div>
    <div className="stage-ctl">
      <div className="stage-dots">${SLIDES.map((p, n) => html`<button key=${p.id} type="button" className=${n === i ? 'on' : ''} aria-label=${'Show ' + p.title} aria-current=${n === i ? 'true' : undefined} onClick=${() => go(n)}>
        ${n === i && running && html`<i key=${i} style=${{ animationDuration: DELAY + 'ms' }}></i>`}</button>`)}</div>
      ${!reduce && html`<button type="button" className="stage-pause" aria-label=${paused ? 'Play slideshow' : 'Pause slideshow'} aria-pressed=${paused} onClick=${() => setPaused((v) => !v)}>
        <${Icon} name=${paused ? 'right' : 'pause'} /></button>`}
    </div>
  </div>`;
}
