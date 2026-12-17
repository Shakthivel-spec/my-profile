import { useState } from 'react';
import { html } from '../lib/html.js';
import { openModal, toast } from '../lib/store.js';
import { Button } from './Button.js';

const reset = (set) => setTimeout(() => set('idle'), 2200);

/** Resume download with a real loading state: the PDF is fetched, saved, and the result is reported. */
export function CvButton({ href = 'Shakthivel_Resume_ATS_Optimized.pdf', variant = 'glass', size, label = 'Download CV', icon = 'download' }) {
  const [state, setState] = useState('idle');
  const onClick = async (e) => {
    e.preventDefault();
    if (state === 'loading') return;
    setState('loading');
    try {
      const res = await fetch(href, { cache: 'no-cache' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const blob = await res.blob();
      const name = href.split('/').pop();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);
      setState('success');
      toast.success('Resume downloaded', name + ' (' + Math.max(1, Math.round(blob.size / 1024)) + ' KB)');
    } catch (err) {
      setState('error');
      toast.error('Download failed', 'Opening the PDF in a new tab instead.');
      window.open(href, '_blank', 'noopener');
    }
    reset(setState);
  };
  return html`<${Button} href=${href} variant=${variant} size=${size} icon=${icon} onClick=${onClick}
    loading=${state === 'loading'} loadingText="Preparing…" status=${state === 'success' || state === 'error' ? state : undefined}
    statusText=${state === 'success' ? 'Downloaded' : 'Failed'}>${label}<//>`;
}

/** Copies text to the clipboard and confirms (or reports failure) with a toast. */
export function CopyButton({ text, label = 'Copy', what = 'Email address' }) {
  const [state, setState] = useState('idle');
  const onClick = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text);
      else {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0';
        document.body.appendChild(ta); ta.select();
        const ok = document.execCommand('copy'); ta.remove();
        if (!ok) throw new Error('copy blocked');
      }
      setState('success');
      toast.success(what + ' copied', text);
    } catch (err) {
      setState('error');
      toast.error('Could not copy', 'Select the address and copy it manually.');
    }
    reset(setState);
  };
  return html`<${Button} variant="ghost" size="sm" icon="copy" onClick=${onClick} status=${state === 'idle' ? undefined : state} statusText=${state === 'success' ? 'Copied' : 'Failed'}>${label}<//>`;
}

export function ProjectButton({ id, name, label }) {
  if (label) return html`<${Button} variant="glass" icon="ne" aria-haspopup="dialog" onClick=${() => openModal({ kind: 'project', id })}>${label}<span className="sr-only"> for ${name}</span><//>`;
  return html`<${Button} variant="icon" icon="ne" aria-haspopup="dialog" aria-label=${'View details for ' + name} onClick=${() => openModal({ kind: 'project', id })} />`;
}
