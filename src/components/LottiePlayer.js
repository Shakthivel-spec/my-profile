import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { html } from '../lib/html.js';
import { loadAnim, loadLib } from '../lib/lottie.js';
import { Skeleton } from './Skeleton.js';

/**
 * Renders one Lottie JSON animation with the SVG renderer.
 * - lazy-loads the player and the JSON, shows a shimmer until ready
 * - loops pause while off-screen
 * - prefers-reduced-motion: no playback, a single representative frame is shown instead
 */
export function LottiePlayer({ name, loop = false, autoplay = true, speed = 1, still, label, className = '', onComplete }) {
  const host = useRef(null);
  const box = useRef(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduce = useReducedMotion();
  const doneRef = useRef(onComplete);
  doneRef.current = onComplete;

  useEffect(() => {
    let anim; let io; let dead = false;
    Promise.all([loadLib(), loadAnim(name)]).then(([lottie, data]) => {
      if (dead || !host.current) return;
      anim = lottie.loadAnimation({ container: host.current, renderer: 'svg', loop: loop && !reduce, autoplay: autoplay && !reduce, animationData: data, rendererSettings: { preserveAspectRatio: 'xMidYMid meet' } });
      anim.setSpeed(speed);
      const whenLoaded = (fn) => (anim.isLoaded ? fn() : anim.addEventListener('DOMLoaded', fn));
      whenLoaded(() => {
        if (dead) return;
        if (reduce) anim.goToAndStop(still != null ? still : (loop ? Math.floor(anim.totalFrames * 0.8) : anim.totalFrames - 1), true);
        setReady(true);
      });
      anim.addEventListener('complete', () => doneRef.current && doneRef.current());
      if (loop && !reduce && 'IntersectionObserver' in window) {
        io = new IntersectionObserver((es) => { if (!anim) return; if (es[0].isIntersecting) anim.play(); else anim.pause(); }, { threshold: 0.05 });
        io.observe(box.current);
      }
    }).catch(() => { if (!dead) setFailed(true); });
    return () => { dead = true; if (io) io.disconnect(); if (anim) anim.destroy(); };
  }, [name, loop, reduce]);

  if (failed) return null;
  return html`<span ref=${box} className=${'lottie ' + className} role=${label ? 'img' : undefined} aria-label=${label} aria-hidden=${label ? undefined : 'true'}>
    <span ref=${host} style=${{ display: 'block', width: '100%', height: '100%' }}></span>
    ${!ready && html`<${Skeleton} className="lottie-ph" r="16px" />`}
  </span>`;
}
