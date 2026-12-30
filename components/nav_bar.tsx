import { Link, NavLink } from 'react-router-dom';
import { APP_URL, REPO_URL } from '../utils/links';
import { ExternalLinkIcon, LogoIcon } from './icons';

const PAGES = [
  { path: '/features', label: 'Features' },
  { path: '/download', label: 'Download' },
  { path: '/hotkeys', label: 'Hotkeys' },
  { path: '/faq', label: 'FAQ' }
];

export function NavBar() {
  return (
    <header className="xe_nav">
      <div className="xe_nav__inner">
        <Link to="/" className="xe_nav__brand">
          <LogoIcon size={22} />
          <span>Xebrine</span>
        </Link>
        <nav className="xe_nav__links" aria-label="Main">
          {PAGES.map((page) => (
            <NavLink
              key={page.path}
              to={page.path}
              className={({ isActive }) => `xe_nav__link${isActive ? ' xe_nav__link--active' : ''}`}
            >
              {page.label}
            </NavLink>
          ))}
          <a className="xe_nav__link" href={REPO_URL}>
            GitHub
            <ExternalLinkIcon size={14} />
          </a>
        </nav>
        <a className="xe_btn xe_btn--accent" href={APP_URL}>
          Open Xebrine
          <ExternalLinkIcon size={14} />
        </a>
      </div>
    </header>
  );
}
