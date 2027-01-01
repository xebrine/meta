import { lazy, StrictMode } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App, { type Pages } from './app';
import { installButtonRipples } from './utils/button_ripple';

const pages: Pages = {
  home: lazy(() => import('./pages/home').then((mod) => ({ default: mod.HomePage }))),
  features: lazy(() => import('./pages/features').then((mod) => ({ default: mod.FeaturesPage }))),
  download: lazy(() => import('./pages/download').then((mod) => ({ default: mod.DownloadPage }))),
  hotkeys: lazy(() => import('./pages/hotkeys').then((mod) => ({ default: mod.HotkeysPage }))),
  faq: lazy(() => import('./pages/faq').then((mod) => ({ default: mod.FaqPage }))),
  about: lazy(() => import('./pages/about').then((mod) => ({ default: mod.AboutPage }))),
  not_found: lazy(() => import('./pages/not_found').then((mod) => ({ default: mod.NotFoundPage })))
};

const removeButtonRipples = installButtonRipples();
if (import.meta.hot) import.meta.hot.dispose(removeButtonRipples);

hydrateRoot(
  document.getElementById('react-root')!,
  <StrictMode>
    <BrowserRouter>
      <App pages={pages} />
    </BrowserRouter>
  </StrictMode>
);
