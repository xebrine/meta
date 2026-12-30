import { Navigate, Route, Routes } from 'react-router-dom';
import { Footer } from './components/footer';
import { LogoIcon } from './components/icons';
import { NavBar } from './components/nav_bar';
import { useScrollToHash } from './hooks/scroll_to_hash';
import { DownloadPage } from './pages/download';
import { FaqPage } from './pages/faq';
import { FeaturesPage } from './pages/features';
import { HomePage } from './pages/home';
import { HotkeysPage } from './pages/hotkeys';

export default function App() {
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
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
