// JSX-free templating: html`<${Component} prop=${value} />` compiles to React.createElement at runtime (no build step).
import htm from 'htm';
import { createElement } from 'react';

export const html = htm.bind(createElement);
