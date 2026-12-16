import { html } from '../lib/html.js';
import { LottiePlayer } from './LottiePlayer.js';

/** Laptop-style device frame that plays the "developer coding" Lottie on its screen. */
export function HeroArt() {
  return html`<div className="device">
    <div className="device-screen">
      <${LottiePlayer} name="coding" loop still=${125} label="Animation of code being typed into an editor window" />
    </div>
    <div className="device-base"></div>
    <div className="device-cap"><span>Laravel · Node.js · React</span><span>In22 Labs</span></div>
  </div>`;
}
