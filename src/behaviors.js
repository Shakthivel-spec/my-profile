// Plain-DOM behaviours for the static page: reveal on scroll, navigation state, skills drum, project deck, timeline, carousels.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

export function initBehaviors() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  marquee();
  reveal(calm);
  navigation(calm);
  drum(calm);
  carousel();
  $$('.flip').forEach((f) => f.addEventListener('click', () => f.classList.toggle('on')));
}

/* Duplicate each marquee row once so the -50% loop is seamless. */
function marquee() {
  $$('.mq-in').forEach((row) => {
    Array.from(row.children).forEach((card) => { const c = card.cloneNode(true); c.setAttribute('aria-hidden', 'true'); row.appendChild(c); });
  });
}

/* One-shot reveal. Hero blocks wait for the splash to leave (app:ready). */
function reveal(calm) {
  const els = $$('[data-anim]');
  if (calm || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return; }
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  const waiting = [];
  let ready = document.documentElement.classList.contains('app-ready');
  els.forEach((el) => { if (!ready && el.closest('.hero')) waiting.push(el); else io.observe(el); });
  if (!ready) window.addEventListener('app:ready', () => { ready = true; waiting.forEach((el) => io.observe(el)); }, { once: true });
}

/* Nav pill, dock highlight, project deck stacking, timeline fill. */
function navigation(calm) {
  const links = $$('#links a'); const pill = $('#pill'); const dockLinks = $$('#dock a'); const sections = $$('[data-sec]');
  const deck = $$('.dk'); const tl = $('#tl');
  let ticking = false; let activeId = '';
  const movePill = (a) => { if (!a) { pill.style.width = '0'; return; } pill.style.width = a.offsetWidth + 'px'; pill.style.transform = 'translateX(' + a.offsetLeft + 'px)'; };

  function update() {
    ticking = false;
    let cur = 'top';
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) cur = s.id; });
    if (cur !== activeId) {
      activeId = cur;
      links.forEach((a) => { const on = a.getAttribute('href') === '#' + cur; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      dockLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
      movePill(links.filter((a) => a.classList.contains('on'))[0]);
    }
    if (!calm) {
      deck.forEach((card, i) => {
        const next = deck[i + 1]; if (!next) return;
        const stuck = parseFloat(getComputedStyle(next).top) || 0;
        const p = clamp(1 - (next.getBoundingClientRect().top - stuck) / (next.offsetHeight * 0.85), 0, 1);
        card.style.transform = 'scale(' + (1 - p * 0.06).toFixed(4) + ')';
        card.style.opacity = (1 - p * 0.35).toFixed(3);
      });
    }
    if (tl) { const r = tl.getBoundingClientRect(); tl.style.setProperty('--fill', (clamp((innerHeight * 0.62 - r.top) / r.height, 0, 1) * 100).toFixed(1) + '%'); }
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { activeId = ''; onScroll(); });
  update();
}

/* Skills: 3D drum. Drag, arrows or auto-rotate; auto-rotate stops on hover, off-screen, reduced motion, or the pause button. */
function drum(calm) {
  const scene = $('#scene'); const el = $('#drum'); if (!scene || !el) return;
  const cards = $$('.sk', el); const N = cards.length; const step = 360 / N;
  const toggle = $('#drumToggle');
  let R = 0; let ang = 0; let target = 0; let dragging = false; let lastX = 0; let hovering = false; let visible = true; let paused = calm;

  const layout = () => { R = Math.round((cards[0].offsetWidth / 2 + 18) / Math.tan(Math.PI / N)); cards.forEach((c, i) => { c.style.transform = 'rotateY(' + i * step + 'deg) translateZ(' + R + 'px)'; }); };
  const draw = () => {
    el.style.transform = 'translateZ(' + -R + 'px) rotateY(' + ang.toFixed(2) + 'deg)';
    cards.forEach((c, i) => { const a = (((i * step + ang) % 360) + 360) % 360; const k = (Math.cos((a * Math.PI) / 180) + 1) / 2; c.style.opacity = (0.3 + 0.7 * k).toFixed(2); c.classList.toggle('front', k > 0.985); });
  };
  const loop = () => {
    if (visible) { if (!dragging && !hovering && !paused) target -= 0.14; ang += (target - ang) * 0.12; draw(); }
    requestAnimationFrame(loop);
  };
  const snap = (dir) => { target = Math.round(target / step) * step + dir * step; };
  layout(); draw(); requestAnimationFrame(loop);
  addEventListener('resize', layout);
  $('#prev').addEventListener('click', () => snap(1));
  $('#next').addEventListener('click', () => snap(-1));
  scene.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; scene.setPointerCapture(e.pointerId); });
  scene.addEventListener('pointermove', (e) => { if (!dragging) return; target += (e.clientX - lastX) * 0.32; lastX = e.clientX; });
  ['pointerup', 'pointercancel'].forEach((t) => scene.addEventListener(t, () => { dragging = false; }));
  scene.addEventListener('mouseenter', () => { hovering = true; });
  scene.addEventListener('mouseleave', () => { hovering = false; });
  if ('IntersectionObserver' in window) new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(scene);
  if (toggle) {
    const sync = () => { toggle.setAttribute('aria-pressed', String(paused)); toggle.setAttribute('aria-label', paused ? 'Start auto-rotation' : 'Pause auto-rotation'); toggle.classList.toggle('paused', paused); };
    toggle.addEventListener('click', () => { paused = !paused; sync(); });
    sync();
  }
}

/* Client work: arrows scroll one card; wraps at the end. No autoplay. */
function carousel() {
  const track = $('#clTrack'); if (!track) return;
  const step = (dir) => {
    const w = $('.cl', track).offsetWidth + 18;
    if (dir > 0 && track.scrollLeft + track.clientWidth >= track.scrollWidth - 8) track.scrollTo({ left: 0 });
    else track.scrollBy({ left: dir * w });
  };
  $('#clPrev').addEventListener('click', () => step(-1));
  $('#clNext').addEventListener('click', () => step(1));
}
