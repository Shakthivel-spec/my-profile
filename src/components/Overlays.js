import { html } from '../lib/html.js';
import { ModalHost } from './Modal.js';
import { ToastViewport } from './Toast.js';

export function Overlays() {
  return html`<${ToastViewport} /><${ModalHost} />`;
}
