// Entry point: mounts React components into the static page and starts the plain-DOM behaviours.
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import { html } from './lib/html.js';
import { Splash } from './components/Splash.js';
import { Overlays } from './components/Overlays.js';
import { HeroArt } from './components/HeroArt.js';
import { GithubPanel } from './components/GithubPanel.js';
import { ContactForm } from './components/ContactForm.js';
import { Stats } from './components/CircularProgress.js';
import { ScrollTop } from './components/ScrollTop.js';
import { CopyButton, CvButton, ProjectButton } from './components/Actions.js';
import { initBehaviors } from './behaviors.js';

const REGISTRY = { Splash, Overlays, HeroArt, GithubPanel, ContactForm, Stats, ScrollTop, CopyButton, CvButton, ProjectButton };

function mountAll() {
  document.querySelectorAll('[data-react]').forEach((el) => {
    const Component = REGISTRY[el.dataset.react];
    if (!Component) return;
    let props = {};
    try { props = el.dataset.props ? JSON.parse(el.dataset.props) : {}; } catch (e) { /* ignore malformed props */ }
    // reducedMotion="user": Framer Motion drops transform animations when the OS asks for less motion
    createRoot(el).render(html`<${MotionConfig} reducedMotion="user"><${Component} ...${props} /><//>`);
  });
}

window.__appStarted = true;
initBehaviors();
mountAll();
