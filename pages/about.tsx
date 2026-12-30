import { EntryList, type Entry } from '../components/entry_list';
import { APP_URL, VOXITY_URL } from '../utils/links';

const THANKS: Entry[] = [
  {
    id: 'thanks_lyrics',
    name: 'Lyrics',
    text: (
      <>
        <a href="https://lrclib.net" target="_blank">LRCLIB</a> and{' '}
        <a href="https://unison.betterlyrics.org" target="_blank">Unison</a>
      </>
    )
  },
  {
    id: 'thanks_radio',
    name: 'Radio stations',
    text: <a href="https://www.radio-browser.info" target="_blank">Radio Browser</a>
  },
  {
    id: 'thanks_scrobbling',
    name: 'Scrobbling and charts',
    text: <a href="https://www.last.fm" target="_blank">Last.fm</a>
  },
  {
    id: 'thanks_metadata',
    name: 'Reading tags and covers',
    text: (
      <>
        <a href="https://mediainfo.js.org" target="_blank">mediainfo.js</a> and{' '}
        <a href="https://github.com/borewit/music-metadata" target="_blank">music-metadata</a>
      </>
    )
  },
  {
    id: 'thanks_font',
    name: 'Font',
    text: <a href="https://fontsource.org/fonts/mona-sans" target="_blank">Mona Sans</a>
  }
];

export function AboutPage() {
  return (
    <div className="xe_page">
      <h1 className="xe_page__title">About</h1>
      <section className="xe_page__section">
        <p className="xe_page__text">
          Xebrine is a very customizable music player for people with a ton of music files. It also does radio. Made by <a href="https://exerinity.com" target="_blank">exerinity</a> with React.
        </p>
        <p className="xe_page__text">
          Xebrine is the spiritual successor to <a href={VOXITY_URL} target="_blank">Voxity</a>. The most concise way to separate the two is that Voxity is a workhorse apparatus and Xebrine is something to occupy your entire second monitor. I guess.
        </p>
      </section>
      <section id="thanks" className="xe_page__section">
        <h2 className="xe_page__heading">Thanks</h2>
        <EntryList entries={THANKS} />
        <p className="xe_page__text">
          <a href={`${APP_URL}/about/thanks`} target="_blank">More</a>
        </p>
      </section>
    </div>
  );
}
