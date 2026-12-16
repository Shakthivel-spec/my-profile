import { html } from '../lib/html.js';

// Shimmer placeholder. Size it with props or CSS; it is hidden from assistive tech.
export function Skeleton({ w, h, r, className = '', style }) {
  return html`<span className=${'skel ' + className} aria-hidden="true" style=${{ width: w, height: h, borderRadius: r, ...style }} />`;
}

export function RepoSkeleton() {
  return html`<div className="skel-card glass" aria-hidden="true">
    <${Skeleton} w="42px" h="42px" r="13px" />
    <${Skeleton} w="70%" h="16px" />
    <${Skeleton} w="40%" h="12px" />
    <${Skeleton} w="30%" h="12px" style=${{ marginTop: 'auto' }} />
  </div>`;
}
