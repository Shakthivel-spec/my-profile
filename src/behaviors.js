// Plain-DOM behaviours for the static page: reveal on scroll, navigation state, timeline fill.
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

export function initBehaviors() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  reveal(calm);
  navigation();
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

/* Active link in the top bar and the mobile dock, plus the timeline fill line. */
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
      links.forEach((a) => { const on = a.getAttribute('href') === '#' + cur; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
      dockLinks.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + cur));
    }
    if (tl) { const r = tl.getBoundingClientRect(); tl.style.setProperty('--fill', (clamp((innerHeight * 0.62 - r.top) / r.height, 0, 1) * 100).toFixed(1) + '%'); }
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => { activeId = ''; onScroll(); });
  update();
}
