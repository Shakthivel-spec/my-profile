import { html } from '../lib/html.js';
import { Icon } from './Icons.js';
import { LottiePlayer } from './LottiePlayer.js';

export function HeroArt() {
  return html`<div className="code-card glass">
    <${LottiePlayer} name="coding" loop still=${125} label="Animation of code being typed into an editor window" />
    <div className="code-meta">
      <span style=${{ display: 'flex', alignItems: 'center', gap: '.7rem' }}><span className="sj-mini">SJ</span><span><b>Software Developer</b><br />Laravel · Node.js · React</span></span>
    </div>
  </div>
  <div className="loc-chip glass"><i><${Icon} name="folder" /></i><span>In22 Labs<small>Chennai, India</small></span></div>`;
}
