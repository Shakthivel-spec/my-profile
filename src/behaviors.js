// Plain-DOM behaviours for the static page: reveal on scroll, navigation state, timeline fill, scroll-driven chapter showcase.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

export function initBehaviors() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  reveal(calm);
  const fx = depth(calm);
  sectionPuzzles(calm);
  navigation(fx);
  showcase(calm);
}

/* One-shot reveal. */
function reveal(calm) {
  const els = $$('[data-anim]');
  if (calm || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  els.forEach((el) => io.observe(el));
}

/* Scroll-linked depth: a wireframe cube in each section corner turns with the scroll. */
function depth(calm) {
  if (calm) return { update() {} };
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
      decos.forEach(([band, d]) => { const r = band.getBoundingClientRect(); if (r.bottom > -50 && r.top < h + 50) d.style.setProperty('--r', ((h - r.top) * 0.22).toFixed(1)); });
    },
  };
}

/**
 * Every section loads as a puzzle: the first time it scrolls into view its content is cut into a grid of tiles
 * (live clones of the real content) that fly in from every direction in 3D and lock together.
 * Content stays hidden until then; without this script, or with reduced motion, nothing is hidden.
 */
function sectionPuzzles(calm) {
  const targets = $$('.band > .wrap, .band > .pane').filter((el) => !el.closest('.showcase'));
  if (calm || !('IntersectionObserver' in window) || !document.body.animate) { targets.forEach((el) => el.classList.add('pz-done')); return; }
  if (!targets.length) return;

  function play(el) {
    const band = el.parentElement;
    const W = el.offsetWidth; const H = el.offsetHeight;
    if (!W || !H) { el.classList.remove('pz-wait'); el.classList.add('pz-done'); return; }
    const cols = innerWidth < 700 ? 3 : innerWidth < 1100 ? 4 : 6;
    const rows = Math.min(10, Math.max(2, Math.ceil(H / (innerWidth < 700 ? 170 : 190))));
    const tw = W / cols; const th = H / rows;
    const layer = document.createElement('div');
    layer.className = 'pz-sec'; layer.setAttribute('aria-hidden', 'true');
    layer.style.cssText = 'left:' + el.offsetLeft + 'px;top:' + el.offsetTop + 'px;width:' + W + 'px;height:' + H + 'px';
    const top = el.getBoundingClientRect().top;
    layer.style.perspectiveOrigin = '50% ' + clamp(innerHeight / 2 - top, 0, H).toFixed(0) + 'px';
    band.appendChild(layer);
    const hs = Math.min(H, innerHeight * 1.1);
    let left = cols * rows; const anims = [];
    const done = () => { anims.forEach((x) => x.cancel()); layer.remove(); el.classList.remove('pz-wait'); el.classList.add('pz-done'); };
    for (let r = 0; r < rows; r += 1) {
      for (let c = 0; c < cols; c += 1) {
        const tile = document.createElement('div');
        tile.className = 'pz-tile';
        tile.style.cssText = 'left:' + c * tw + 'px;top:' + r * th + 'px;width:' + tw + 'px;height:' + th + 'px';
        const clone = el.cloneNode(true);
        clone.classList.remove('pz-wait', 'pz-done'); clone.classList.add('pz-wclone');
        clone.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
        clone.querySelectorAll('[style]').forEach((e) => { if (e.style.opacity === '0') e.style.opacity = '1'; if (/translate/.test(e.style.transform || '')) e.style.transform = 'none'; });
        clone.style.cssText = 'left:' + -c * tw + 'px;top:' + -r * th + 'px;width:' + W + 'px;height:' + H + 'px';
        tile.appendChild(clone); layer.appendChild(tile);
        const cx = (c + 0.5) / cols - 0.5; const cy = (r + 0.5) / rows - 0.5;
        const rnd = (k) => (Math.random() - 0.5) * k;
        const from = 'translate3d(' + (cx * W * (1.4 + Math.random()) + rnd(W * 0.4)).toFixed(0) + 'px,' + (cy * hs * (1.2 + Math.random()) + rnd(hs * 0.4)).toFixed(0) + 'px,' + (-500 - Math.random() * 900).toFixed(0) + 'px) rotateX(' + rnd(160).toFixed(0) + 'deg) rotateY(' + rnd(160).toFixed(0) + 'deg) rotateZ(' + rnd(50).toFixed(0) + 'deg) scale(.4)';
        const delay = (r / rows) * 340 + Math.random() * 320; const dur = 850 + Math.random() * 300;
        tile.style.setProperty('--pd', delay.toFixed(0) + 'ms');
        const an = tile.animate([{ transform: from, opacity: 0 }, { opacity: 1, offset: 0.3 }, { transform: 'none', opacity: 1 }], { duration: dur, delay, easing: 'cubic-bezier(.17,.84,.3,1)', fill: 'both' });
        an.onfinish = () => { left -= 1; if (left === 0) done(); };
        anims.push(an);
      }
    }
    setTimeout(() => { if (layer.isConnected) done(); }, 3500); // never leave a section hidden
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
  // safety net: if the page was reloaded far down, anything already above the fold must not stay hidden
  setTimeout(() => targets.forEach((el) => { const r = el.getBoundingClientRect(); if (r.bottom < 0 && el.classList.contains('pz-wait')) { el.classList.remove('pz-wait'); el.classList.add('pz-done'); } }), 1200);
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
  const bar = $('#pinBar'); const cue = $('#cue'); const replay = $('#replay');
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

  if (replay) replay.addEventListener('click', () => {
    scrollTo({ top: top(), behavior: 'instant' });
    slides.forEach((s) => s.classList.remove('is-active'));
    void root.offsetWidth; // restart the assemble transition
    idx = -1; setActive(0, true);
  });

  setActive(Math.min(N - 1, Math.floor(progress() * N)), false);
  if (idx === 0) {
    const intro = () => setTimeout(() => queueAssemble(0), 250);
    if (document.documentElement.classList.contains('app-ready')) intro(); else window.addEventListener('app:ready', intro, { once: true });
  }
  update();
}
