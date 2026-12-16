import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { html } from '../lib/html.js';
import { PROJECTS } from '../data/projects.js';
import { Button } from './Button.js';
import { Icon } from './Icons.js';
import { LottiePlayer } from './LottiePlayer.js';

export function ProjectDialog({ startId, onClose }) {
  const [i, setI] = useState(Math.max(0, PROJECTS.findIndex((p) => p.id === startId)));
  const p = PROJECTS[i];
  const go = (d) => setI((i + d + PROJECTS.length) % PROJECTS.length);

  return html`<div>
    <${AnimatePresence} mode="wait" initial=${false}>
      <${motion.div} key=${p.id} initial=${{ opacity: 0, x: 18 }} animate=${{ opacity: 1, x: 0 }} exit=${{ opacity: 0, x: -18 }} transition=${{ duration: 0.18 }}>
        <div className="modal-head">
          <div className="modal-art"><${LottiePlayer} name="tech" loop speed=${0.8} still=${30} /></div>
          <div>
            <span className="dk-tag">${p.tag}</span>
            <h2 id="modal-title">${p.title}</h2>
            <small className="hint">${p.subtitle}</small>
          </div>
        </div>
        <ul className="modal-list">${p.points.map((t) => html`<li key=${t}>${t}</li>`)}</ul>
        <div className="chips">${p.tech.map((t) => html`<span className="chip" key=${t}>${t}</span>`)}</div>
      <//>
    <//>
    <div className="modal-foot">
      <span className="hint">In22 Labs · ${i + 1} of ${PROJECTS.length}</span>
      <div style=${{ display: 'flex', gap: '.6rem' }}>
        <button type="button" className="arrow" aria-label="Previous project" onClick=${() => go(-1)}><${Icon} name="left" /></button>
        <button type="button" className="arrow" aria-label="Next project" onClick=${() => go(1)}><${Icon} name="right" /></button>
        <${Button} variant="glass" size="sm" onClick=${onClose} data-autofocus="true">Close<//>
      </div>
    </div>
  </div>`;
}
