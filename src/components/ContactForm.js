import { useRef, useState } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { html } from '../lib/html.js';
import { toast } from '../lib/store.js';
import { Button } from './Button.js';
import { LottiePlayer } from './LottiePlayer.js';

// Messages are delivered to the inbox through FormSubmit (https://formsubmit.co). The first message ever sent triggers a one-time
// activation email to this address; until it is confirmed the service answers "failed" and the form reports an error.
const INBOX = 'shakthivel801@gmail.com';
const ENDPOINT = 'https://formsubmit.co/ajax/' + INBOX;
const LIMIT = 1000;

const RULES = {
  name: (v) => (v.trim().length < 2 ? 'Please enter your name.' : ''),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter a valid email address, like name@example.com.'),
  message: (v) => (v.trim().length < 10 ? 'Tell me a little more (at least 10 characters).' : v.trim().length > LIMIT ? 'Please keep it under ' + LIMIT + ' characters.' : ''),
};
const validate = (vals) => Object.fromEntries(Object.keys(RULES).map((k) => [k, RULES[k](vals[k])]).filter(([, msg]) => msg));

function Field({ id, label, hint, error, children }) {
  return html`<div className="field">
    <label htmlFor=${id}><span>${label}</span>${hint && html`<small>${hint}</small>`}</label>
    ${children}
    <${AnimatePresence} initial=${false}>
      ${error && html`<${motion.p} key="e" id=${id + '-err'} className="field-err" role="alert" initial=${{ opacity: 0, height: 0 }} animate=${{ opacity: 1, height: 'auto' }} exit=${{ opacity: 0, height: 0 }} transition=${{ duration: 0.18 }}>${error}<//>`}
    <//>
  </div>`;
}

function Overlay({ children }) {
  return html`<${motion.div} className="form-overlay" initial=${{ opacity: 0 }} animate=${{ opacity: 1 }} exit=${{ opacity: 0 }} transition=${{ duration: 0.2 }}>${children}<//>`;
}

export function ContactForm() {
  const [vals, setVals] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [failure, setFailure] = useState('');
  const shake = useAnimationControls();
  const refs = { name: useRef(null), email: useRef(null), message: useRef(null) };
  const honey = useRef(null);

  const check = (field, value) => setErrors((e) => ({ ...e, [field]: RULES[field](value) }));
  const change = (field) => (e) => {
    const value = e.target.value;
    setVals((v) => ({ ...v, [field]: value }));
    if (touched[field]) check(field, value);
  };
  const blur = (field) => () => { setTouched((t) => ({ ...t, [field]: true })); check(field, vals[field]); };

  const send = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(vals);
    if (Object.keys(found).length) {
      setErrors(found); setTouched({ name: true, email: true, message: true });
      shake.start({ x: [0, -9, 9, -6, 6, -3, 0], transition: { duration: 0.45 } });
      const first = Object.keys(found)[0];
      refs[first].current && refs[first].current.focus();
      const n = Object.keys(found).length;
      toast.error('Check the form', n + (n === 1 ? ' field needs' : ' fields need') + ' attention.');
      return;
    }
    if (honey.current && honey.current.value) { setStatus('success'); return; } // bots fill the hidden field; humans never see it

    setStatus('sending'); setFailure('');
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST', signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: vals.name.trim(), email: vals.email.trim(), message: vals.message.trim(), _subject: 'Portfolio message from ' + vals.name.trim(), _template: 'table', _replyto: vals.email.trim() }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !(data.success === true || data.success === 'true')) throw new Error(data.message || 'The message service answered with an error (' + res.status + ').');
      setStatus('success');
      toast.success('Message sent', 'Thanks ' + vals.name.trim().split(' ')[0] + ', I will reply by email.');
    } catch (err) {
      const msg = err.name === 'AbortError' ? 'The request timed out. Check your connection and try again.'
        : err instanceof TypeError ? 'Could not reach the message service. Check your connection and try again.'
        : err.message;
      setFailure(msg); setStatus('error');
      toast.error('Message not sent', msg);
    } finally { clearTimeout(timer); }
  };

  const again = () => { setVals({ name: '', email: '', message: '' }); setErrors({}); setTouched({}); setStatus('idle'); };
  const mailto = 'mailto:' + INBOX + '?subject=' + encodeURIComponent('Portfolio message from ' + vals.name) + '&body=' + encodeURIComponent(vals.message + '\n\n' + vals.name + ' <' + vals.email + '>');
  const sending = status === 'sending';
  const err = (k) => (touched[k] ? errors[k] : '');
  const aria = (k) => ({ 'aria-invalid': err(k) ? 'true' : undefined, 'aria-describedby': err(k) ? k + '-err' : undefined });

  return html`<div className="form-card">
    <${motion.form} className="form" noValidate onSubmit=${send} animate=${shake} aria-busy=${sending ? 'true' : undefined}>
      <${Field} id="f-name" label="Name" error=${err('name')}>
        <input ref=${refs.name} id="f-name" className="input" name="name" autoComplete="name" placeholder="Your name" value=${vals.name} onChange=${change('name')} onBlur=${blur('name')} disabled=${sending} ...${aria('name')} />
      <//>
      <${Field} id="f-email" label="Email" error=${err('email')}>
        <input ref=${refs.email} id="f-email" className="input" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" value=${vals.email} onChange=${change('email')} onBlur=${blur('email')} disabled=${sending} ...${aria('email')} />
      <//>
      <${Field} id="f-message" label="Message" hint=${vals.message.length + ' / ' + LIMIT} error=${err('message')}>
        <textarea ref=${refs.message} id="f-message" className="input" name="message" rows="5" placeholder="Tell me about the role or project" value=${vals.message} onChange=${change('message')} onBlur=${blur('message')} disabled=${sending} ...${aria('message')}></textarea>
      <//>
      <input ref=${honey} className="hp" type="text" name="_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <div className="form-foot">
        <small>Your message goes straight to my inbox. Nothing is stored on this site.</small>
        <${Button} type="submit" icon="send" loading=${sending} loadingText="Sending…">Send message<//>
      </div>
    <//>
    <${AnimatePresence}>
      ${sending && html`<${Overlay} key="sending">
        <${LottiePlayer} name="loading" loop label="Sending" /><h3>Sending your message</h3><p>This usually takes a couple of seconds.</p>
      <//>`}
      ${status === 'success' && html`<${Overlay} key="ok">
        <${LottiePlayer} name="success" label="Success" /><h3>Message sent</h3><p>Thanks for reaching out. I will reply to ${vals.email || 'you'} soon.</p>
        <div className="row"><${Button} variant="glass" size="sm" onClick=${again} data-autofocus="true">Send another<//></div>
      <//>`}
      ${status === 'error' && html`<${Overlay} key="err">
        <${LottiePlayer} name="error" label="Error" /><h3>Could not send</h3><p>${failure}</p>
        <div className="row">
          <${Button} size="sm" icon="retry" onClick=${() => setStatus('idle')}>Try again<//>
          <${Button} variant="glass" size="sm" icon="mail" href=${mailto}>Email me instead<//>
        </div>
      <//>`}
    <//>
  </div>`;
}
