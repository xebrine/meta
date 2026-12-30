import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { APP_URL, ORG_URL, REPO_URL } from '../utils/links';
import { CloseIcon, ExternalLinkIcon, LogoIcon, MenuIcon } from './icons';

const PAGES = [
  { path: '/about', label: 'About' },
  { path: '/download', label: 'Download' },
  { path: '/faq', label: 'FAQ' },
  { path: '/features', label: 'Features' },
  { path: '/hotkeys', label: 'Hotkeys' }
];

export function NavBar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="xe_nav">
      <div className="xe_nav__inner">
        <Link to="/" className="xe_nav__brand" onClick={() => setOpen(false)}>
          <LogoIcon size={22} />
          <span>Xebrine</span>
        </Link>
        <button
          type="button"
          className="xe_nav__menu"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="xe_nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
        </button>
        <nav
          id="xe_nav-links"
          className={`xe_nav__links${open ? ' xe_nav__links--open' : ''}`}
          aria-label="Main"
          onClick={() => setOpen(false)}
        >
          {PAGES.map((page) => (
            <NavLink
              key={page.path}
              to={page.path}
              className={({ isActive }) => `xe_nav__link${isActive ? ' xe_nav__link--active' : ''}`}
            >
              {page.label}
            </NavLink>
          ))}
          <a className="xe_nav__link" href={ORG_URL}>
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
