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
  showcase(calm);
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
const CARD_SEL = '.sec-grid > div:first-child, .profile > *, .meta-row > div, .rg, .bk-info, .clients > h3, .cl, .gh-head, .gh-grid > *, .pane > .sec-label, .pane > h2, .tl-item, .cred > div, .step, .contact-copy > .sec-label, .contact-copy > h2, .contact-copy > p, .c-link, #contactForm';

function sectionPuzzles(calm) {
  const targets = $$('.band > .wrap, .band > .pane').filter((el) => !el.closest('.showcase'));
  if (calm || !('IntersectionObserver' in window) || !document.body.animate) { targets.forEach((el) => el.classList.add('pz-done')); return; }
  if (!targets.length) return;

  /* The skill hands and the bookcase assemble like the chapters: cut into tiles that fly in 3D and lock together. */
  function tileAssemble(box, onDone) {
    const W = box.offsetWidth; const H = box.offsetHeight;
    if (!W || !H) { onDone(); return; }
    const cols = innerWidth < 700 ? 4 : innerWidth < 1100 ? 6 : 8;
    const rows = Math.min(6, Math.max(2, Math.round(H / 110)));
    const tw = W / cols; const th = H / rows;
    const layer = document.createElement('div');
    layer.className = 'pz-sec'; layer.setAttribute('aria-hidden', 'true'); layer.inert = true;
    const base = box.cloneNode(true);
    base.removeAttribute('id'); base.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
    box.classList.add('pz-hold'); box.appendChild(layer);
    const anims = []; let left = cols * rows;
    const done = () => { anims.forEach((x) => x.cancel()); layer.remove(); box.classList.remove('pz-hold'); onDone(); };
    const rnd = (k) => (Math.random() - 0.5) * k;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const tile = document.createElement('div');
        tile.className = 'pz-tile';
        tile.style.cssText = 'left:' + c * tw + 'px;top:' + r * th + 'px;width:' + tw + 'px;height:' + th + 'px';
        const clone = base.cloneNode(true);
        clone.classList.add('pz-wclone');
        clone.style.cssText = 'left:' + -c * tw + 'px;top:' + -r * th + 'px;width:' + W + 'px;height:' + H + 'px';
        tile.appendChild(clone); layer.appendChild(tile);
        const cx = (c + 0.5) / cols - 0.5; const cy = (r + 0.5) / rows - 0.5;
        const from = 'translate3d(' + (cx * W * (1.2 + Math.random()) + rnd(W * 0.4)).toFixed(0) + 'px,' + (cy * H * (1.2 + Math.random()) + rnd(H * 0.5)).toFixed(0) + 'px,' + (-500 - Math.random() * 900).toFixed(0) + 'px) rotateX(' + rnd(160).toFixed(0) + 'deg) rotateY(' + rnd(160).toFixed(0) + 'deg) rotateZ(' + rnd(50).toFixed(0) + 'deg) scale(.4)';
        const an = tile.animate([{ transform: from, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'none', opacity: 1 }],
          { duration: 800 + Math.random() * 250, delay: (r / rows) * 300 + Math.random() * 260, easing: 'cubic-bezier(.17,.84,.3,1)', fill: 'both' });
        an.onfinish = () => { left -= 1; if (left === 0) done(); };
        anims.push(an);
      }
    }
    setTimeout(() => { if (layer.isConnected) done(); }, 3200); // never leave it hidden
  }

  function play(el) {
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
    const tiled = $$('.deck, .case', el);
    if (!tiled.length) { setTimeout(() => el.classList.add('pz-done'), 800); return; }
    let pending = tiled.length; // cards flip open once the tiles have locked together
    tiled.forEach((box) => tileAssemble(box, () => { pending -= 1; if (pending === 0) el.classList.add('pz-done'); }));
  }

  targets.forEach((el) => el.classList.add('pz-wait', 'pz-flat'));
  const timers = new Map();
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const el = e.target;
    if (e.isIntersecting) {
      clearTimeout(timers.get(el));
      timers.set(el, setTimeout(() => { io.unobserve(el); play(el); }, 140)); // skip sections that only flash past during a long scroll
    } else clearTimeout(timers.get(el));
  }), { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });
  targets.forEach((el) => io.observe(el));
  // safety net: sections already scrolled past (page reloaded far down) must never stay hidden
  setTimeout(() => targets.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < 0 && el.classList.contains('pz-wait')) { el.classList.remove('pz-wait'); el.classList.add('pz-done'); } }), 1200);
}

/* Bookcase in the Work section: hovering or focusing a book pulls it out and fills the side card; clicking opens the project popup. */
function bookshelf() {
  const books = $$('#shelf .bk'); const info = $('#bkInfo'); const open = $('#bkOpen');
  if (!books.length || !info) return;
  const set = (sel, v) => { const n = $(sel, info); if (n) n.textContent = v; };
  let cur = books[0]; cur.classList.add('is-cur');
  const show = (b) => {
    if (b === cur) return;
    cur.classList.remove('is-cur'); cur = b; b.classList.add('is-cur');
    set('.bi-no', b.dataset.no); set('.bi-t', b.dataset.title); set('.bi-d', b.dataset.desc); set('.bi-s span', b.dataset.stack);
  };
  books.forEach((b) => {
    b.addEventListener('mouseenter', () => show(b));
    b.addEventListener('focus', () => show(b));
    b.addEventListener('click', () => { show(b); openModal({ kind: 'project', id: b.dataset.id }); });
  });
  if (open) open.addEventListener('click', () => openModal({ kind: 'project', id: cur.dataset.id }));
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

/**
 * Chapter showcase: a tall section with one sticky full-screen stage. Scrolling moves through the chapters,
 * each chapter assembles in 3D while wireframe mini-cubes fly in from both screen edges and meet in the middle.
 * No arrow buttons: scroll, the chapter bar, or the progress segments. Without this script the chapters are plain stacked sections.
 */
function showcase(calm) {
  const root = $('#top.showcase'); if (!root) return;
  const pin = $('.pin', root); const slides = $$('.cs', root); const N = slides.length;
  const chapBtns = $$('[data-go]', root); const segs = $$('.chap-segs i', root);
  const bar = $('#pinBar'); const cue = $('#cue');
  const navH = () => { const h = $('.nav'); return h ? h.offsetHeight : 0; };
  let idx = -1; let ticking = false;

  root.classList.add('cs-on');

  const span = () => Math.max(1, root.offsetHeight - pin.offsetHeight);
  const top = () => root.getBoundingClientRect().top + scrollY - navH(); // page Y where the stage starts sticking
  const progress = () => clamp((scrollY - top()) / span(), 0, 1);

  /* Puzzle assembly: the incoming chapter is cut into a grid of tiles that fly in from every direction
     (3D, scattered) and lock together into the full view. Tiles are live clones of the chapter, so the real content assembles. */
  let layer = null; let anims = []; let timer = 0; let snapRaf = 0;
  function stopPuzzle() {
    clearTimeout(timer);
    anims.forEach((x) => x.cancel()); anims = [];
    if (layer) { layer.remove(); layer = null; }
  }
  function settle() {
    stopPuzzle();
    root.classList.add('snap'); root.classList.remove('assembling'); // show the real chapter with no transition
    cancelAnimationFrame(snapRaf);
    snapRaf = requestAnimationFrame(() => { snapRaf = requestAnimationFrame(() => root.classList.remove('snap')); });
  }
  function assemble(n) {
    stopPuzzle();
    const src = slides[n];
    const W = src.offsetWidth; const H = src.offsetHeight;
    if (!W || !H) { settle(); return; }
    const cols = innerWidth < 700 ? 4 : innerWidth < 1100 ? 6 : 8; const rows = innerWidth < 700 ? 5 : 4;
    const tw = W / cols; const th = H / rows;
    layer = document.createElement('div'); layer.className = 'puzzle'; layer.setAttribute('aria-hidden', 'true');
    pin.appendChild(layer);
    let left = cols * rows;
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const tile = document.createElement('div');
        tile.className = 'pz-tile';
        tile.style.cssText = 'left:' + c * tw + 'px;top:' + r * th + 'px;width:' + tw + 'px;height:' + th + 'px';
        const clone = src.cloneNode(true);
        clone.removeAttribute('inert'); clone.classList.add('pz-clone');
        clone.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
        clone.style.cssText = 'left:' + -c * tw + 'px;top:' + -r * th + 'px;width:' + W + 'px;height:' + H + 'px';
        tile.appendChild(clone); layer.appendChild(tile);
        const cx = (c + 0.5) / cols - 0.5; const cy = (r + 0.5) / rows - 0.5; const dist = Math.hypot(cx, cy);
        const rnd = (k) => (Math.random() - 0.5) * k;
        const from = 'translate3d(' + (cx * W * (1.3 + Math.random()) + rnd(W * 0.4)).toFixed(0) + 'px,' + (cy * H * (1.3 + Math.random()) + rnd(H * 0.4)).toFixed(0) + 'px,' + (-500 - Math.random() * 900).toFixed(0) + 'px) rotateX(' + rnd(160).toFixed(0) + 'deg) rotateY(' + rnd(160).toFixed(0) + 'deg) rotateZ(' + rnd(50).toFixed(0) + 'deg) scale(.4)';
        const delay = Math.random() * 380 + dist * 260; const dur = 850 + Math.random() * 300;
        tile.style.setProperty('--pd', delay.toFixed(0) + 'ms');
        const an = tile.animate([{ transform: from, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'none', opacity: 1 }], { duration: dur, delay, easing: 'cubic-bezier(.17,.84,.3,1)', fill: 'both' });
        an.onfinish = () => { left -= 1; if (left === 0) settle(); };
        anims.push(an);
      }
    }
  }
  function queueAssemble(n) {
    if (calm || !pin.animate) return;
    root.classList.add('assembling'); // hide the real chapter until the tiles have locked together
    clearTimeout(timer);
    timer = setTimeout(() => assemble(n), 120); // a fast scroll across several chapters only builds the last one
  }

  function setActive(n, burst) {
    if (n === idx && !burst) return;
    const changed = n !== idx;
    idx = n;
    slides.forEach((s, i) => {
      const on = i === n;
      s.classList.toggle('is-active', on); s.classList.toggle('is-before', i < n); s.classList.toggle('is-after', i > n);
      s.toggleAttribute('inert', !on); s.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
    chapBtns.forEach((b, i) => { b.classList.toggle('on', i === n); if (i === n) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    segs.forEach((g, i) => g.classList.toggle('on', i <= n));
    if (cue) cue.classList.toggle('gone', n !== 0);
    if (changed) window.dispatchEvent(new CustomEvent('showcase:slide', { detail: n }));
    if (burst || changed) queueAssemble(n);
  }

  function update() {
    ticking = false;
    const p = progress();
    if (bar) bar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    setActive(Math.min(N - 1, Math.floor(p * N)), false);
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);

  const goTo = (i) => scrollTo({ top: top() + span() * ((i + 0.5) / N), behavior: calm ? 'auto' : 'smooth' });
  chapBtns.forEach((b) => b.addEventListener('click', () => goTo(Number(b.dataset.go))));

  setActive(Math.min(N - 1, Math.floor(progress() * N)), false);
  if (idx === 0) {
    const intro = () => setTimeout(() => queueAssemble(0), 250);
    if (document.documentElement.classList.contains('app-ready')) intro(); else window.addEventListener('app:ready', intro, { once: true });
  }
  update();
}
