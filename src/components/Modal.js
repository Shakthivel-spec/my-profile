import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { html } from '../lib/html.js';
import { closeModal, modalStore, useStore } from '../lib/store.js';
import { Icon } from './Icons.js';
import { ProjectDialog } from './ProjectDialog.js';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Accessible glass dialog shell: role=dialog + aria-modal, focus moves in and is trapped,
 * Esc / backdrop click close it, the page behind is inert and scroll-locked, focus returns to the opener.
 */
export function Modal({ labelId, onClose, opener, children }) {
  const dialog = useRef(null);
  useEffect(() => {
    const root = document.documentElement;
    const gap = window.innerWidth - root.clientWidth;
    root.classList.add('modal-open');
    if (gap > 0) root.style.paddingRight = gap + 'px';
    const behind = Array.from(document.body.children).filter((el) => el.id !== 'overlay-root' && el.tagName !== 'SCRIPT');
    behind.forEach((el) => el.setAttribute('inert', ''));
    const first = dialog.current.querySelector('[data-autofocus]') || dialog.current;
    first.focus({ preventScroll: true });

    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab') return;
      const items = Array.from(dialog.current.querySelectorAll(FOCUSABLE));
      if (!items.length) { e.preventDefault(); return; }
      const a = items[0]; const z = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === a || document.activeElement === dialog.current)) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      behind.forEach((el) => el.removeAttribute('inert'));
      root.classList.remove('modal-open'); root.style.paddingRight = '';
      if (opener && opener.focus && document.contains(opener)) opener.focus({ preventScroll: true });
    };
  }, []);

  return html`<${motion.div} className="modal-back" initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} exit=${{ opacity: 0 }} transition=${{ duration: 0.2 }}
      onMouseDown=${(e) => { if (e.target === e.currentTarget) onClose(); }}>
    <${motion.div} ref=${dialog} className="modal" role="dialog" aria-modal="true" aria-labelledby=${labelId} tabIndex="-1"
      initial=${{ opacity: 0, y: 28, scale: 0.96 }} animate=${{ opacity: 1, y: 0, scale: 1 }} exit=${{ opacity: 0, y: 20, scale: 0.97 }} transition=${{ type: 'spring', stiffness: 380, damping: 32 }}>
      <button type="button" className="modal-x" aria-label="Close dialog" onClick=${onClose}><${Icon} name="x" /></button>
      ${children}
    <//>
  <//>`;
}

export function ModalHost() {
  const m = useStore(modalStore);
  return html`<${AnimatePresence}>
    ${m && html`<${Modal} key="modal" labelId="modal-title" onClose=${closeModal} opener=${m.opener}>
      ${m.kind === 'project' && html`<${ProjectDialog} startId=${m.id} onClose=${closeModal} />`}
    <//>`}
  <//>`;
}
