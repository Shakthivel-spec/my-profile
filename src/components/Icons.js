import { html } from '../lib/html.js';

const P = {
  check: 'M5 12.5l4.5 4.5L19 7.5',
  x: 'M6 6l12 12M18 6L6 18',
  info: 'M12 11v5M12 7.5v.01M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z',
  alert: 'M12 8v5M12 16.5v.01M10.3 3.9L2.4 17.5A2 2 0 0 0 4.1 20.5h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z',
  send: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
  copy: 'M9 9h10a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  ne: 'M7 17L17 7M8 7h9v9',
  pause: 'M9 5v14M15 5v14',
  up: 'M12 19V5M5 12l7-7 7 7',
  mail: 'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7l-10 7L2 7',
  folder: 'M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z',
  github: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22',
  left: 'M15 6l-6 6 6 6',
  right: 'M9 6l6 6-6 6',
  retry: 'M21 12a9 9 0 1 1-3-6.7M21 4v5h-5',
};

export function Icon({ name, size, className }) {
  const s = size ? { width: size, height: size } : null;
  return html`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className=${className} style=${s}><path d=${P[name]} /></svg>`;
}

// Simple glyphs for the technologies shown in the orbit loader.
export function TechIcon({ kind }) {
  const common = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' };
  const txt = { textAnchor: 'middle', dominantBaseline: 'central', fontFamily: 'Poppins, sans-serif', fontWeight: 700, fill: 'currentColor', stroke: 'none' };
  if (kind === 'react') return html`<svg ...${common}><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" /><ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" /></svg>`;
  if (kind === 'php') return html`<svg ...${common}><ellipse cx="12" cy="12" rx="10.5" ry="6.6" /><text x="12" y="12.4" fontSize="7.6" ...${txt}>php</text></svg>`;
  if (kind === 'js') return html`<svg ...${common}><rect x="2.5" y="2.5" width="19" height="19" rx="4.5" /><text x="12" y="13" fontSize="9" ...${txt}>JS</text></svg>`;
  if (kind === 'laravel') return html`<svg ...${common}><path d="M12 2.5l8.2 4.7v9.6L12 21.5l-8.2-4.7V7.2z" /><text x="12" y="12.6" fontSize="9" ...${txt}>L</text></svg>`;
  return html`<svg ...${common}><ellipse cx="12" cy="5.8" rx="7.5" ry="3" /><path d="M4.5 5.8v12.4c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V5.8M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3" /></svg>`;
}
