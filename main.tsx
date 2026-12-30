import { StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './app';
import { installButtonRipples } from './utils/button_ripple';

const removeButtonRipples = installButtonRipples();
if (import.meta.hot) import.meta.hot.dispose(removeButtonRipples);

hydrateRoot(
  document.getElementById('xebrine')!,
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
