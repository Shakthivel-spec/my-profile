// Plain-DOM behaviours for the static page: reveal on scroll, navigation state, timeline fill, scroll-driven chapter showcase.
import { openModal } from './lib/store.js';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

export function initBehaviors() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  reveal(calm);
  sectionPuzzles(calm);
  bookshelf();
  navigation();
  hero();
}

/* One-shot reveal. */
function reveal(calm) {
  const els = $$('[data-anim]');
  if (calm || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((el) => io.observe(el));
}

/**
 * Every section loads as live puzzle cards: the real blocks of the section (heading, rows, cards, rings, steps, form...)
 * fly in from every direction in 3D and lock into place. These are the actual elements, not snapshots, so
 * anything that is still loading (GitHub repositories, form, rings) keeps rendering live.
 * Without this script, or with reduced motion, nothing is hidden.
 */
const CARD_SEL = '.sec-grid > div:first-child, .profile > *, .meta-row > div, .rg, .yr-tabs, .bk-info, .gh-head, .gh-grid > *, .pane > .sec-label, .pane > h2, .tl-item, .cred > div, .step, .contact-copy > .sec-label, .contact-copy > h2, .contact-copy > p, .c-link, #contactForm';

/**
 * "Paper cards" entrance for a set of cards or books that sit in one row: every item slides in from the left or the right edge of
 * the screen (alternating), they land on one pile so a single card shows, pause, then the pile opens out into the row.
 * Returns how long it takes (ms). Works on the real elements through their translate / rotate / opacity, so hover etc. keep working.
 */
function dealCards(items) {
  const n = items.length;
  if (!n || !items[0].animate) return 0;
  const SIDE = 620; const GAP = 26; const HOLD = 320; const OPEN = 760; const OSTEP = 48;
  const rects = items.map((c) => c.getBoundingClientRect());
  const centre = (r) => [r.left + r.width / 2, r.top + r.height / 2];
  const [bx, by] = centre(rects[0]);
  const parse = (v) => { const m = String(v).match(/-?[\d.]+/g) || []; return [parseFloat(m[0] || 0), parseFloat(m[1] || 0)]; };
  const openBegin = SIDE + (n - 1) * GAP + HOLD;
  const total = openBegin + (n - 1) * OSTEP + OPEN;
  items.forEach((c, i) => {
    const cs = getComputedStyle(c);
    const [ex, ey] = cs.translate === 'none' ? [0, 0] : parse(cs.translate);
    const er = cs.rotate === 'none' ? 0 : parseFloat(cs.rotate);
    const [cx, cy] = centre(rects[i]);
    const order = n - 1 - i; // the first item arrives last, so it is the single card that shows on top of the pile
    const left = i % 2 === 0;
    const offX = left ? -rects[i].width - 60 : innerWidth + rects[i].width + 60;
    const inStart = order * GAP; const inEnd = inStart + SIDE;
    const oStart = openBegin + i * OSTEP; const oEnd = oStart + OPEN;
    const T = (x, y) => (x + ex).toFixed(1) + 'px ' + (y + ey).toFixed(1) + 'px';
    const pile = ((i * 37) % 9 - 4) * 1.4;
    const kf = (ms, tr, rot, op, easing) => ({ offset: Math.min(1, ms / total), translate: tr, rotate: rot + 'deg', opacity: op, easing: easing || 'linear' });
    c.style.zIndex = String(100 + (n - i));
    const an = c.animate([
      kf(0, T(offX - cx, by - cy), left ? -16 : 16, 0, 'linear'),
      kf(inStart, T(offX - cx, by - cy), left ? -16 : 16, 0, 'cubic-bezier(.2,.8,.25,1)'),
      kf(inEnd, T(bx - cx, by - cy), pile, 1, 'linear'),
      kf(oStart, T(bx - cx, by - cy), pile, 1, 'cubic-bezier(.25,.9,.3,1.08)'),
      kf(oEnd, T(0, 0), er, 1, 'linear'),
      kf(total, T(0, 0), er, 1, 'linear'),
    ], { duration: total, fill: 'backwards' });
    an.onfinish = () => { c.style.zIndex = ''; };
    an.oncancel = () => { c.style.zIndex = ''; };
  });
  return total;
}

function sectionPuzzles(calm) {
  const targets = $$('.band > .wrap, .band > .pane').filter((el) => !el.closest('.hero'));
  if (calm || !('IntersectionObserver' in window) || !document.body.animate) { targets.forEach((el) => el.classList.add('pz-done')); return; }
  if (!targets.length) return;

  function play(el) {
    const run = el._pz = (el._pz || 0) + 1;
    el.classList.add('pz-flat');
    const cards = $$(CARD_SEL, el);
    cards.forEach((c) => c.removeAttribute('data-anim'));
    el.classList.remove('pz-wait');
    const er = el.getBoundingClientRect();
    const ex = er.left + er.width / 2; const ey = innerHeight / 2;
    const rnd = (k) => (Math.random() - 0.5) * k;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const dx = clamp((r.left + r.width / 2 - ex) * (0.9 + Math.random() * 0.9) + rnd(160), -900, 900);
      const dy = clamp((r.top + r.height / 2 - ey) * 0.7 + rnd(240), -650, 650);
      const z = -(500 + Math.random() * 900);
      const from = 'perspective(1200px) translate3d(' + dx.toFixed(0) + 'px,' + dy.toFixed(0) + 'px,' + z.toFixed(0) + 'px) rotateX(' + rnd(150).toFixed(0) + 'deg) rotateY(' + rnd(150).toFixed(0) + 'deg) rotateZ(' + rnd(40).toFixed(0) + 'deg) scale(.5)';
      c.animate([{ transform: from, opacity: 0 }, { opacity: 1, offset: 0.35 }, { transform: 'perspective(1200px) translate3d(0,0,0)', opacity: 1 }],
        { duration: 800 + Math.random() * 300, delay: Math.min(i * 45, 800) + Math.random() * 140, easing: 'cubic-bezier(.17,.84,.3,1)', fill: 'backwards' });
    });
    // skill cards and books: slide in from both sides onto one pile, then open into a single row
    let wait = 800;
    const sets = [];
    $$('.deck', el).forEach((d) => sets.push($$('.pc', d)));
    $$('.case', el).forEach((cs) => sets.push($$('.shelf-row:not([hidden]) .bk', cs)));
    if (sets.length) wait = Math.max(...sets.map((set) => dealCards(set))) + 120;
    setTimeout(() => { if (el._pz === run) el.classList.add('pz-done'); }, wait);
  }

  /* Every time a section scrolls into view it plays again: once it has left the screen completely it is put back to its
     hidden start state, so scrolling down (or back up) assembles it again. */
  const state = new Map(); // section -> 'wait' | 'played'
  const reset = (el) => {
    el._pz = (el._pz || 0) + 1; // cancels any step still waiting from the previous run
    el.classList.remove('pz-done'); el.classList.add('pz-wait');
    state.set(el, 'wait');
  };
  targets.forEach((el) => { el.classList.add('pz-wait', 'pz-flat'); state.set(el, 'wait'); });
  const timers = new Map();
  const ioIn = new IntersectionObserver((es) => es.forEach((e) => {
    const el = e.target;
    if (e.isIntersecting) {
      clearTimeout(timers.get(el));
      timers.set(el, setTimeout(() => { if (state.get(el) === 'wait') { state.set(el, 'played'); play(el); } }, 140)); // skip sections that only flash past during a long scroll
    } else clearTimeout(timers.get(el));
  }), { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });
  const ioOut = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting && state.get(e.target) === 'played') reset(e.target); }), { threshold: 0 });
  targets.forEach((el) => { ioIn.observe(el); ioOut.observe(el); });
  // safety net: sections already scrolled past (page reloaded far down) must never stay hidden
  setTimeout(() => targets.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < 0 && el.classList.contains('pz-wait')) { el.classList.remove('pz-wait'); el.classList.add('pz-done'); } }), 1200);
}

/* Library rack in the Work section: one row of equal books per period. Hover or focus pulls a book out and fills the strip below;
   clicking a project book opens the project popup (client work only shows its details in the strip). */
function bookshelf() {
  const root = $('#shelf'); const info = $('#bkInfo'); const open = $('#bkOpen');
  const tabs = $$('.yr'); const rows = $$('.shelf-row', root || document);
  if (!root || !info || !rows.length) return;
  const set = (sel, v) => { const n = $(sel, info); if (n) n.textContent = v; };
  let cur = null;
  const show = (b) => {
    if (b === cur) return;
    if (cur) cur.classList.remove('is-cur');
    cur = b; b.classList.add('is-cur');
    set('.bi-no', b.dataset.no); set('.bi-t', b.dataset.title); set('.bi-d', b.dataset.desc); set('.bi-s span', b.dataset.stack); set('.bi-s small', b.dataset.label);
    if (open) open.hidden = b.dataset.kind === 'client';
  };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const activate = (i, animate) => {
    rows.forEach((r, k) => { r.hidden = k !== i; });
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
    if (cur) cur.classList.remove('is-cur');
    cur = null; show($('.bk', rows[i]));
    if (animate && !calm) dealCards($$('.bk', rows[i]));
  };
  $$('.bk', root).forEach((b) => {
    b.addEventListener('mouseenter', () => show(b));
    b.addEventListener('focus', () => show(b));
    b.addEventListener('click', () => { show(b); if (b.dataset.kind !== 'client') openModal({ kind: 'project', id: b.dataset.id }); });
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => activate(i, true));
    t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length; activate(n, true); tabs[n].focus(); } });
  });
  if (open) open.addEventListener('click', () => { if (cur) openModal({ kind: 'project', id: cur.dataset.id }); });
  activate(0);
}

/* Hero: the name drops in like water once the page is ready; the stage on the right changes project by itself. */
function hero() {
  const h = $('.hero'); if (!h) return;
  heroVideo($$('.hero-video', h));
  let ready = false;
  const go = () => { ready = true; setTimeout(() => h.classList.add('drop'), 200); };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => es.forEach((e) => {
      if (!ready) return;
      if (e.isIntersecting) h.classList.add('drop'); else h.classList.remove('drop');
    }), { threshold: 0 }).observe(h);
  }
  if (document.documentElement.classList.contains('app-ready')) go(); else window.addEventListener('app:ready', go, { once: true });
}

/* Active link in the top bar and the mobile dock, plus the timeline fill line. */
const SECTION_LINK = { github: 'projects', approach: 'experience' }; // sections that have no link of their own
function navigation() {
  const links = $$('#links a'); const dockLinks = $$('#dock a'); const sections = $$('[data-sec]');
  const tl = $('#tl');
  let ticking = false; let activeId = '';

  function update() {
    ticking = false;
    let cur = 'top';
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) cur = s.id; });
    if (cur !== activeId) {
      activeId = cur;
      const pick = (list) => { const ids = list.map((a) => a.getAttribute('href').slice(1)); return ids.includes(cur) ? cur : (SECTION_LINK[cur] || cur); };
      const curLink = pick(links); const curDock = pick(dockLinks);
      links.forEach((a) => { const on = a.getAttribute('href') === '#' + curLink; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      dockLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + curDock));
    }
    if (tl) { const r = tl.getBoundingClientRect(); tl.style.setProperty('--fill', (clamp((innerHeight * 0.62 - r.top) / r.height, 0, 1) * 100).toFixed(1) + '%'); }
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { activeId = ''; onScroll(); });
  update();
}

/* The cover clip shows a name badge in its first seconds, so only the part after it (START..end) is played, with two stacked
   videos cross-fading into each other to make a seamless loop. Reduced motion shows a still frame. */
function heroVideo(vs) {
  if (vs.length < 2) return;
  const START = 5; const FADE = 0.8;
  const [a, b] = vs;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const play = (v) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
  let cur = a; let other = b; let switching = false;
  const seek = (v) => { try { v.currentTime = START; } catch (e) { /* not ready yet */ } };
  const begin = () => {
    seek(cur);
    if (b.readyState >= 1) seek(b); else b.addEventListener('loadedmetadata', () => seek(b), { once: true });
    if (calm) return;
    play(cur);
    const tick = () => {
      const d = cur.duration;
      if (!switching && d && cur.currentTime >= d - FADE) {
        switching = true;
        const out = cur; const inc = other;
        if (Math.abs(inc.currentTime - START) > 0.3) seek(inc);
        play(inc);
        inc.style.zIndex = 2; out.style.zIndex = 1;
        inc.style.opacity = 1;
        setTimeout(() => { out.pause(); seek(out); out.style.opacity = 0; cur = inc; other = out; switching = false; }, FADE * 1000);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (a.readyState >= 1) begin(); else a.addEventListener('loadedmetadata', begin, { once: true });
}
