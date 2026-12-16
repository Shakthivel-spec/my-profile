import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationFrame, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { html } from '../lib/html.js';
import { TechIcon } from './Icons.js';

export const ORBIT_ICONS = [
  { id: 'laravel', name: 'Laravel' },
  { id: 'react', name: 'React' },
  { id: 'php', name: 'PHP' },
  { id: 'js', name: 'JavaScript' },
  { id: 'db', name: 'MySQL' },
];

function Tile({ icon, angle, rot, onActive, active }) {
  const upright = useTransform(rot, (v) => -(v + angle)); // keeps the glyph upright while the track turns
  return html`<div className="orbit-slot" style=${{ '--a': angle + 'deg' }}>
    <${motion.div} className=${'orbit-tile' + (active ? ' on' : '')} style=${{ rotate: upright }} title=${icon.name}
      whileHover=${{ scale: 1.2 }} whileTap=${{ scale: 0.9 }} transition=${{ type: 'spring', stiffness: 420, damping: 22 }}
      onHoverStart=${() => onActive(icon.name)} onHoverEnd=${() => onActive(null)}
      onTapStart=${() => onActive(icon.name)}>
      <${TechIcon} kind=${icon.id} />
    <//>
  </div>`;
}

/**
 * Interactive orbit loader. Five technology tiles circle a centre slot (`children`).
 * - hover slows the orbit and names the tile; drag/swipe spins it and it coasts back to its pace
 * - reduced motion: no rotation, tiles sit still but still react to hover
 * - rotation pauses while the loader is off-screen
 */
export function OrbitLoader({ size = 'lg', icons = ORBIT_ICONS, speed = 22, children, className = '' }) {
  const reduce = useReducedMotion();
  const rot = useMotionValue(0);
  const root = useRef(null);
  const boost = useRef(0);
  const slow = useRef(false);
  const visible = useRef(true);
  const [active, setActive] = useState(null);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((es) => { visible.current = es[0].isIntersecting; });
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useAnimationFrame((t, delta) => {
    if (reduce || !visible.current) return;
    const dt = Math.min(delta, 64) / 1000;
    boost.current *= Math.pow(0.05, dt); // drag impulse fades out
    rot.set(rot.get() + ((slow.current ? speed * 0.25 : speed) + boost.current) * dt);
  });

  const onPan = (e, info) => {
    rot.set(rot.get() + info.delta.x * 0.5);
    boost.current = Math.max(-160, Math.min(160, info.velocity.x * 0.06));
  };

  return html`<div ref=${root} className=${'orbit ' + size + ' ' + className}
      onPointerEnter=${() => { slow.current = true; }} onPointerLeave=${() => { slow.current = false; setActive(null); }}>
    <span className="orbit-ring" aria-hidden="true"></span>
    <span className="orbit-ring in" aria-hidden="true"></span>
    <${motion.div} className="orbit-track" style=${{ rotate: rot }} onPan=${onPan} aria-hidden="true">
      ${icons.map((ic, i) => html`<${Tile} key=${ic.id} icon=${ic} angle=${(360 / icons.length) * i - 90} rot=${rot} active=${active === ic.name} onActive=${setActive} />`)}
    <//>
    <div className="orbit-core">${children}</div>
    <${AnimatePresence}>
      ${active && html`<${motion.span} key=${active} className="orbit-tip glass" initial=${{ opacity: 0, y: 6 }} animate=${{ opacity: 1, y: 0 }} exit=${{ opacity: 0 }} transition=${{ duration: 0.15 }} aria-hidden="true">${active}<//>`}
    <//>
  </div>`;
}

/** Three bouncing dots, the animated "in progress" indicator that sits next to loading text. */
export function LoadingDots() {
  const reduce = useReducedMotion();
  return html`<span className="dots" aria-hidden="true">
    ${[0, 1, 2].map((i) => html`<${motion.i} key=${i} animate=${reduce ? { opacity: 0.8 } : { opacity: [0.25, 1, 0.25], y: [0, -3, 0] }} transition=${{ duration: 1, repeat: Infinity, delay: i * 0.16, ease: 'easeInOut' }} />`)}
  </span>`;
}
