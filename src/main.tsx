import '@oddbird/popover-polyfill';

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import { App } from './App';
import { initFontScale } from './core/fontScale';

initFontScale();

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('No se encontró el contenedor raíz #root.');
}

createRoot(rootEl).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
