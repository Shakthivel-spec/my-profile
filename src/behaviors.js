// Plain-DOM behaviours for the static page: reveal on scroll, navigation state, timeline fill, scroll-driven chapter showcase.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

export function initBehaviors() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  reveal(calm);
  const fx = depth(calm);
  navigation(fx);
  showcase(calm);
}

/* Which blocks get which 3D entrance, with a stagger between siblings. */
const ENTRANCES = [
  ['.sec-grid > div:first-child', 'flipL'], ['.profile p', 'tilt'], ['.pull', 'flipR'], ['.meta-row', 'tilt'],
  ['.col', 'tilt'], ['.work-list .w-row', 'alt'], ['.clients', 'tilt'], ['.cl', 'pop'], ['#githubRoot', 'tilt'],
  ['.tl-item', 'flipL'], ['.cred', 'tilt'], ['.step', 'pop'], ['.contact-copy', 'flipL'], ['#contactForm', 'flipR'],
];
function upgradeEntrances() {
  ENTRANCES.forEach(([sel, kind]) => {
    $$(sel).forEach((el, i) => {
      if (el.closest('.showcase')) return;
      el.setAttribute('data-anim', kind === 'alt' ? (i % 2 ? 'flipR' : 'flipL') : kind);
      const same = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.matches(sel.split(' ').pop())) : [];
      el.style.setProperty('--d', Math.min(same.indexOf(el), 5) * 90 + 'ms');
    });
  });
}

/* One-shot reveal. */
function reveal(calm) {
  if (!calm) upgradeEntrances();
  const els = $$('[data-anim]');
  if (calm || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((el) => io.observe(el));
}

/* Scroll-linked depth: each section tilts up out of the page as it enters, and a wireframe cube turns with the scroll. */
function depth(calm) {
  if (calm) return { update() {} };
  const tilts = $$('.band > .wrap, .band > .pane').filter((el) => !el.closest('.showcase'));
  tilts.forEach((el) => el.classList.add('depth'));
  const decos = [];
  $$('.band').forEach((band) => {
    if (band.closest('.showcase')) return;
    const d = document.createElement('div');
    d.className = 'deco'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<span class="mc-in"><i></i><i></i><i></i><i></i><i></i><i></i></span>';
    band.appendChild(d); decos.push([band, d]);
  });
  return {
    update() {
      const h = innerHeight;
      tilts.forEach((el) => { const r = el.getBoundingClientRect(); el.style.setProperty('--t', clamp((h * 0.98 - r.top) / (h * 0.5), 0, 1).toFixed(3)); });
      decos.forEach(([band, d]) => { const r = band.getBoundingClientRect(); if (r.bottom > -50 && r.top < h + 50) d.style.setProperty('--r', ((h - r.top) * 0.22).toFixed(1)); });
    },
  };
}

/* Active link in the top bar and the mobile dock, plus the timeline fill line. */
function navigation(fx) {
  const links = $$('#links a'); const dockLinks = $$('#dock a'); const sections = $$('[data-sec]');
  const tl = $('#tl');
  let ticking = false; let activeId = '';

  function update() {
    ticking = false;
    let cur = 'top';
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) cur = s.id; });
    if (cur !== activeId) {
      activeId = cur;
      links.forEach((a) => { const on = a.getAttribute('href') === '#' + cur; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      dockLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
    }
    fx.update();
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
  const bar = $('#pinBar'); const cue = $('#cue'); const fx = $('#cubeFx'); const replay = $('#replay');
  const navH = () => { const h = $('.nav'); return h ? h.offsetHeight : 0; };
  let idx = -1; let ticking = false;

  root.classList.add('cs-on');

  const span = () => Math.max(1, root.offsetHeight - pin.offsetHeight);
  const top = () => root.getBoundingClientRect().top + scrollY - navH(); // page Y where the stage starts sticking
  const progress = () => clamp((scrollY - top()) / span(), 0, 1);

  let lastBurst = 0;
  function cubes() {
    if (calm || !fx || !fx.animate) return;
    if (performance.now() - lastBurst < 500) return; // a long smooth scroll passes several chapters: one burst is enough
    lastBurst = performance.now();
    const w = fx.clientWidth; const h = fx.clientHeight; const per = innerWidth < 700 ? 5 : 8;
    for (let side = 0; side < 2; side += 1) {
      for (let k = 0; k < per; k += 1) {
        const size = 16 + Math.random() * 22;
        const y = h * (0.12 + Math.random() * 0.76);
        const fromX = side ? w + 40 : -40 - size;
        const toX = w / 2 + (Math.random() - 0.5) * w * 0.16 - size / 2;
        const toY = h * 0.5 + (Math.random() - 0.5) * h * 0.2;
        const el = document.createElement('div');
        el.className = 'mc'; el.style.setProperty('--s', size.toFixed(0) + 'px'); el.style.setProperty('--d', (3 + Math.random() * 3).toFixed(1) + 's');
        el.innerHTML = '<span class="mc-in"><i></i><i></i><i></i><i></i><i></i><i></i></span>';
        fx.appendChild(el);
        const delay = k * 55 + Math.random() * 120; const dur = 950 + Math.random() * 350;
        const a = el.animate([
          { transform: 'translate3d(' + fromX + 'px,' + y + 'px,0) scale(.6)', opacity: 0 },
          { opacity: 1, offset: 0.2 },
          { transform: 'translate3d(' + toX + 'px,' + toY + 'px,0) scale(1.1)', opacity: 1, offset: 0.82 },
          { transform: 'translate3d(' + toX + 'px,' + toY + 'px,0) scale(.1)', opacity: 0 },
        ], { duration: dur, delay, easing: 'cubic-bezier(.45,.05,.25,1)', fill: 'both' });
        a.onfinish = () => el.remove();
      }
    }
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
    if (burst || changed) cubes();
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

  if (replay) replay.addEventListener('click', () => {
    scrollTo({ top: top(), behavior: 'instant' });
    slides.forEach((s) => s.classList.remove('is-active'));
    void root.offsetWidth; // restart the assemble transition
    idx = -1; setActive(0, true);
  });

  setActive(Math.min(N - 1, Math.floor(progress() * N)), false);
  if (idx === 0) {
    const intro = () => requestAnimationFrame(() => cubes());
    if (document.documentElement.classList.contains('app-ready')) intro(); else window.addEventListener('app:ready', intro, { once: true });
  }
  update();
}
