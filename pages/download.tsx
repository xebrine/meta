import { DownloadIcon, ExternalLinkIcon } from '../components/icons';
import { usePageTitle } from '../hooks/page_title';
import { APP_URL } from '../utils/links';

const VERSION = '3.0.1';
const BASE = 'https://espresso.exerinity.com/xebr';

interface Download {
  label: string;
  size: string;
  url: string;
}

const LINUX: Download[] = [
  { label: 'AppImage', size: '129 MB', url: `${BASE}/Xebrine-${VERSION}.AppImage` },
  { label: '.rpm (64-bit)', size: '89 MB', url: `${BASE}/xebrine-desktop-${VERSION}.x86_64.rpm` },
  { label: '.deb (64-bit)', size: '101 MB', url: `${BASE}/xebrine-desktop_${VERSION}_amd64.deb` }
];

const WINDOWS: Download[] = [
  { label: 'Setup', size: '101 MB', url: `${BASE}/Xebrine%20Setup%20${VERSION}.exe` },
  { label: 'Portable', size: '101 MB', url: `${BASE}/Xebrine%20${VERSION}.exe` }
];

function DownloadList({ items }: { items: Download[] }) {
  return (
    <div className="xe_downloads">
      {items.map((item) => (
        <div key={item.label} className="xe_downloads__item">
          <span className="xe_downloads__icon">
            <DownloadIcon size={18} />
          </span>
          <div className="xe_downloads__details">
            <strong>{item.label}</strong>
            <span>{item.size}</span>
          </div>
          <a className="xe_btn xe_btn--accent xe_btn--small" href={item.url} aria-label={`Download ${item.label}`}>
            <DownloadIcon size={14} />
            Download
          </a>
        </div>
      ))}
    </div>
  );
}

export function DownloadPage() {
  usePageTitle('Download');

  return (
    <div className="xe_page xe_page--narrow">
      <h1 className="xe_page__title">Download</h1>

      <section id="browser" className="xe_page__section">
        <h2 className="xe_page__heading">Browser</h2>
        <a className="xe_btn xe_btn--accent" href={APP_URL}>
          Open Xebrine
          <ExternalLinkIcon size={14} />
        </a>
      </section>

      <section id="desktop" className="xe_page__section">
        <h2 className="xe_page__heading">Desktop {VERSION}</h2>
        <p className="xe_page__text">
          The Electron wrapper adds a faster file scanner, a tray icon, MPRIS support on Linux, and also 
          supports <a href="https://musicpresence.app" target="_blank" rel="noopener noreferrer">Music Presence on Discord</a>
        </p>
        <h3 id="linux" className="xe_page__subheading">Linux</h3>
        <DownloadList items={LINUX} />
        <h3 id="windows" className="xe_page__subheading">Windows</h3>
        <p className="xe_page__text">The Windows versions are experimental and don't really do much</p>
        <DownloadList items={WINDOWS} />
        <h3 id="macos" className="xe_page__subheading">macOS</h3>
        <p className="xe_page__text">
          Not yet, I don't have a Mac to build on and don't really want
          to blindly ship binaries that might not work
        </p>
      </section>
    </div>
  );
}
