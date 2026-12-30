import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/footer';
import { LogoIcon } from './components/icons';
import { NavBar } from './components/nav_bar';
import { usePageTitle } from './hooks/page_title';
import { useScrollToHash } from './hooks/scroll_to_hash';
import { AboutPage } from './pages/about';
import { DownloadPage } from './pages/download';
import { FaqPage } from './pages/faq';
import { FeaturesPage } from './pages/features';
import { HomePage } from './pages/home';
import { HotkeysPage } from './pages/hotkeys';
import { NotFoundPage } from './pages/not_found';

export default function App() {
  usePageTitle();
  useScrollToHash();

  return (
    <div className="xe_xebrine">
      <div className="xe_page-backdrop" aria-hidden="true">
        <LogoIcon />
      </div>
      <NavBar />
      <main className="xe_main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/hotkeys" element={<HotkeysPage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
