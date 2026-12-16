import { AnimatePresence, motion } from 'framer-motion';
import { html } from '../lib/html.js';
import { Icon } from './Icons.js';

/**
 * Glass / primary / ghost button with a real loading state.
 * loading  -> spinner + loadingText, aria-busy, clicks ignored
 * status   -> 'success' | 'error' flashes the result colour and icon (parent resets it)
 */
export function Button({ variant = 'primary', size, loading = false, loadingText, status, statusText, href, icon, className = '', children, onClick, ...rest }) {
  const cls = ['btn', 'btn-' + variant, size ? 'btn-' + size : '', status ? 'is-' + status : '', className].filter(Boolean).join(' ');
  const key = loading ? 'loading' : status || 'idle';
  const body = html`<${AnimatePresence} mode="wait" initial=${false}>
    <${motion.span} key=${key} className="btn-label" initial=${{ opacity: 0, y: 6 }} animate=${{ opacity: 1, y: 0 }} exit=${{ opacity: 0, y: -6 }} transition=${{ duration: 0.16 }}>
      ${loading ? html`<i className="spinner" aria-hidden="true"></i>${loadingText || children}`
        : status === 'success' ? html`<${Icon} name="check" />${statusText || children}`
        : status === 'error' ? html`<${Icon} name="x" />${statusText || children}`
        : html`${icon && html`<${Icon} name=${icon} />`}${children}`}
    <//>
  <//>`;
  const motionProps = { whileHover: { y: -2 }, whileTap: { scale: 0.97 }, transition: { type: 'spring', stiffness: 500, damping: 30 } };
  const click = (e) => { if (loading) { e.preventDefault(); return; } if (onClick) onClick(e); };
  if (href) return html`<${motion.a} href=${href} className=${cls} aria-busy=${loading ? 'true' : undefined} onClick=${click} ...${motionProps} ...${rest}>${body}<//>`;
  return html`<${motion.button} type=${rest.type || 'button'} className=${cls} aria-busy=${loading ? 'true' : undefined} aria-disabled=${loading ? 'true' : undefined} onClick=${click} ...${motionProps} ...${rest}>${body}<//>`;
}
