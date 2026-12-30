import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ScreenViewer } from '../components/screen_viewer';
import { usePageTitle } from '../hooks/page_title';
import { APP_URL } from '../utils/links';
import { SCREENS, screenThumbPath } from '../utils/screens';

export function HomePage() {
  const [active, setActive] = useState(SCREENS[0]);
  usePageTitle("Xebrine: what are you listening to today?");

  const show = (screen: (typeof SCREENS)[number]) => {
    setActive(screen);
    document.documentElement.dataset.accent = screen.id;
  };

  return (
    <>
      <section className="xe_hero">
        <div className="xe_hero__intro">
          <h1 className="xe_hero__title">Xebrine is a local highly customizable power-user desktop music player.</h1>
          <p className="xe_hero__lead">
            Word-by-word lyrics, playlist aggregation, auto mix, Last.fm scrobbling, internet radio, remote control, 
            customizable everything, guess the song and a whole lot more!<br/><strong>All in your browser!</strong>
          </p>
          <div className="xe_hero__platforms">
            <a className="xe_btn xe_btn--accent xe_platform" href={APP_URL}>
              <strong>Open Xebrine</strong>
              <span>xebrine.com</span>
            </a>
            <Link className="xe_btn xe_platform" to="/download">
              <strong>Desktop</strong>
              <span>Linux/Windows</span>
            </Link>
          </div>
          <p className="xe_hero__note">
            Firefox, iOS, or something else? <Link to="/faq#browsers">Only the radio might work...</Link>
          </p>
        </div>
        <ScreenViewer screen={active} />
      </section>

      <section className="xe_screens" aria-label="Screenshots">
        {SCREENS.map((screen) => (
          <button
            key={screen.id}
            type="button"
            className={`xe_screens__item${screen.id === active.id ? ' xe_screens__item--active' : ''}`}
            aria-pressed={screen.id === active.id}
            onClick={() => show(screen)}
          >
            <img src={screenThumbPath(screen.id)} alt="" />
            <span className="xe_label">{screen.label}</span>
          </button>
        ))}
      </section>

      <p className="xe_home__note">
        This is the meta/about site for Xebrine. The actual app is not here - for that, please <a href={APP_URL}>go here</a>
      </p>
    </>
  );
}
