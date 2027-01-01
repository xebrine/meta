import { Suspense, type ComponentType } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { ChunkBoundary } from './components/chunk_boundary';
import { Footer } from './components/footer';
import { LogoIcon } from './components/icons';
import { NavBar } from './components/nav_bar';
import { usePageTitle } from './hooks/page_title';
import { useScrollToHash } from './hooks/scroll_to_hash';

export type Pages = Record<
  'home' | 'features' | 'download' | 'hotkeys' | 'faq' | 'about' | 'not_found',
  ComponentType
>;

export default function App({ pages }: { pages: Pages }) {
  const { pathname } = useLocation();
  usePageTitle();
  useScrollToHash();

  return (
    <div className="xe_xebrine">
      <div className="xe_page-backdrop" aria-hidden="true">
        <LogoIcon />
      </div>
      <NavBar />
      <main className="xe_main">
        <ChunkBoundary reset_key={pathname}>
          <Suspense fallback={null}>
            <Routes>
              <Route path="/" element={<pages.home />} />
              <Route path="/features" element={<pages.features />} />
              <Route path="/download" element={<pages.download />} />
              <Route path="/hotkeys" element={<pages.hotkeys />} />
              <Route path="/faq" element={<pages.faq />} />
              <Route path="/about" element={<pages.about />} />
              <Route path="*" element={<pages.not_found />} />
            </Routes>
          </Suspense>
        </ChunkBoundary>
      </main>
      <Footer />
    </div>
  );
}
