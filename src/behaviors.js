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

function sectionPuzzles(calm) {
  const targets = $$('.band > .wrap, .band > .pane').filter((el) => !el.closest('.hero'));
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
  const activate = (i) => {
    rows.forEach((r, k) => { r.hidden = k !== i; });
    tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; });
    if (cur) cur.classList.remove('is-cur');
    cur = null; show($('.bk', rows[i]));
  };
  $$('.bk', root).forEach((b) => {
    b.addEventListener('mouseenter', () => show(b));
    b.addEventListener('focus', () => show(b));
    b.addEventListener('click', () => { show(b); if (b.dataset.kind !== 'client') openModal({ kind: 'project', id: b.dataset.id }); });
  });
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => activate(i));
    t.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length; activate(n); tabs[n].focus(); } });
  });
  if (open) open.addEventListener('click', () => { if (cur) openModal({ kind: 'project', id: cur.dataset.id }); });
  activate(0);
}

/* Hero: the name drops in like water once the page is ready; the stage on the right changes project by itself. */
function hero() {
  const h = $('.hero'); if (!h) return;
  heroVideo($$('.hero-video', h));
  const go = () => setTimeout(() => h.classList.add('drop'), 200);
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
