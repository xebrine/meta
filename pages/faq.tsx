import { Link } from 'react-router-dom';
import { EntryList, type Entry } from '../components/entry_list';
import { usePageTitle } from '../hooks/page_title';
import { REPO_URL, VOXITY_URL } from '../utils/links';

const QUESTIONS: Entry[] = [
  {
    id: 'browsers',
    name: 'Why does Xebrine not work in Firefox or on my iFart?',
    text: (
      <>
        To scan files, Xebrine needs the <a href="https://developer.mozilla.org/en-US/docs/Web/API/File_System_Access_API">File System Access API</a>, which only Chromium likes. Firefox and Safari on iOS does not support it (which consequentially means that no browser on iOS will work). But, the radio DOES work on those browsers!
      </>
    )
  },
  {
    id: 'streaming',
    name: 'Is Xebrine a streaming service?',
    text: 'nope'
  },
  {
    id: 'formats',
    name: 'Which formats does Xebrine play?',
    text: 'Whichever your browser supports, which in most cases is MP3, AAC, OGG, WAV, FLAC, Opus, and whatever else. Xebrine works best with well-tagged MP3, AAC and FLAC files.'
  },
  {
    id: 'memory',
    name: 'Is Xebrine lightweight?',
    text: 'That\'s debatable, but the short answer is no. It uses more memory than a native player like fb2k but much less than something big like Spotify or YouTube Music. Expected memory usage for about 120 enqueued songs is 110 MB to 330 MB, and usually higher for more songs.'
  },
  {
    id: 'electron',
    name: 'Do I need the desktop version?',
    text: (
      <>
        Only if you want its additional amenities, which are described <Link to="/download">here</Link>.
      </>
    )
  },
  {
    id: 'voxity',
    name: 'What\'s up with Voxity and Xebrine?',
    text: (
      <>
       <a href={VOXITY_URL} target="_blank">Voxity</a> is the precursor to Xebrine, a much simpler and mechanical music player. Xebrine is the spiritual successor, with a lot more features traded for a lot more complexity. 
      </>
    )
  },
  {
    id: 'name',
    name: 'How do you say it?',
    text: 'zeh-brine'
  },
  {
    id: 'source',
    name: 'Is Xebrine open source?',
    text: (
      <>
        <a href={REPO_URL} target="_blank">
          Yes
        </a>
      </>
    )
  }
];

export function FaqPage() {
  usePageTitle('FAQ');

  return (
    <div className="xe_page">
      <h1 className="xe_page__title">FAQ</h1>
      <EntryList entries={QUESTIONS} />
    </div>
  );
}
