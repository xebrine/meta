import type { Entry } from '../components/entry_list';

interface FeatureGroup {
  id: string;
  label: string;
  entries: Entry[];
}

export const FEATURE_GROUPS: FeatureGroup[] = [
  {
    id: 'library',
    label: 'Library',
    entries: [
      {
        id: 'folder_scanning',
        name: 'Folder scanning',
        text: 'Aim Xebrine at your music folders and it reads the tags and covers into a database with up to four workers working concurrently'
      },
      {
        id: 'playlists',
        name: 'Playlists',
        text: 'M3U, M3U8 and PLS files are picked up during scans and get their own page'
      },
      {
        id: 'search',
        name: 'Search',
        text: 'The search page looks through titles, artists and albums at once, ranks what it finds, ignores accents, and tries to forgive typos'
      },
      {
        id: 'deep_search',
        name: 'Deep search',
        text: 'Combine any of artist, title, album, year and duration, and the duration can be ballparked to within 30 seconds'
      },
      {
        id: 'ignore_rules',
        name: 'Ignore rules',
        text: 'Leave out tracks that are missing a cover, title, artist or album, are in a certain format, or are over a certain size'
      },
      {
        id: 'explicit_tags',
        name: 'Explicit tags',
        text: 'Lyrics are scanned for profanity, offending songs get marked with a big old E'
      },
      {
        id: 'rich_stats',
        name: 'Rich stats',
        text: 'Two different pages that report how eclectic your library is (or not), one has simple numbers, the other has graphs and charts'
      }
    ]
  },
  {
    id: 'playback',
    label: 'Playback',
    entries: [
      {
        id: 'queue',
        name: 'Queue',
        text: 'Drag to reorder, search through it, jump anywhere, or remove everything above or below a track'
      },
      {
        id: 'shuffle',
        name: 'Shuffle',
        text: 'Not purely random; songs you heard recently are less likely to come up early'
      },
      {
        id: 'auto_mix',
        name: 'Auto mix',
        text: 'Estimates the BPM of the current and next track, then beat-matches a crossfade between them, from 5 to 90 seconds long. A colored pill tells you how well the two should mix. The BPM detection is entirely bespoke and written by yours truly, and works fairly well for long house tracks and not much else'
      },
      {
        id: 'auto_play',
        name: 'Auto play',
        text: 'When the queue runs out, Xebrine keeps picking songs. It can pick anything, stay with the same artist, stay within about 20% of the last length, or both'
      },
      {
        id: 'equalizer',
        name: 'Equalizer',
        text: '18 bands from 32 Hz to 16 kHz, with a preamp, intensity slider, and 11 presets'
      },
      {
        id: 'volume_boost',
        name: 'Volume boost',
        text: 'The volume goes up to 150%'
      },
      {
        id: 'sleep_timer',
        name: 'Sleep timer',
        text: 'Stop after a set duration, at a set time, after X amount of tracks, when the queue runs out, or even when your battery reaches a certain level'
      },
      {
        id: 'visualizer',
        name: 'Visualizer',
        text: 'A real-time, audio-reactive visualizer in the player bar'
      },
      {
        id: 'media_controls',
        name: 'Media controls',
        text: 'Media controls in your system can play, pause, skip and seek, this and that'
      }
    ]
  },
  {
    id: 'lyrics',
    label: 'Lyrics',
    entries: [
      {
        id: 'synced_lyrics',
        name: 'Synced lyrics',
        text: 'Timed lyrics from LRCLIB or Unison, click a line to jump to it'
      },
      {
        id: 'word_sync',
        name: 'Word by word',
        text: 'LRCLIB and Unison have word-by-word lyrics, which Xebrine will gladly show you'
      },
      {
        id: 'lrclib_search',
        name: 'LRCLIB search',
        text: 'A handy modal for searching through LRCLIB with sorting (Unison soon)'
      },
      {
        id: 'lyric_files',
        name: 'Lyric files',
        text: 'Import your own LRC, SRT or VTT lyrics, yes, SRT and VTT, Xebrine will translate them into timed lyrics'
      },
      {
        id: 'lyrics_images',
        name: 'Lyrics images',
        text: 'Pick up to seven lines and turn them into an image'
      }
    ]
  },
  {
    id: 'interface',
    label: 'Interface',
    entries: [
      {
        id: 'fullscreen_player',
        name: 'Fullscreen player',
        text: 'Maximal shows everything at a glance: cover, lyrics, up next, and just played. Minimal is mostly cover art, with optional lyrics or queue'
      },
      {
        id: 'player_bar',
        name: 'Player bar',
        text: 'Compact or comfortable, top or bottom, and more customization'
      },
      {
        id: 'themes',
        name: 'Themes',
        text: 'Several themes including adaptive, which takes its color from the current cover art'
      },
      {
        id: 'side_panel',
        name: 'Side panel',
        text: 'Displays the queue or lyrics on the right of the screen'
      },
      {
        id: 'context_menus',
        name: 'Context menus',
        text: 'Nearly everything has one'
      },
      {
        id: 'home_layout',
        name: 'Home layout',
        text: 'Choose what is on the home page and in what order'
      },
      {
        id: 'keyboard',
        name: 'Keyboard',
        text: 'Hotkeys for playing, seeking, volume, shuffle, repeat and more. Page Up and Page Down can be set to move between the pages in the sidebar.'
      },
      {
        id: 'accessibility',
        name: 'Accessibility',
        text: 'Reduced motion, turn off transparency, or have song changes read aloud. If it says an artist wrong, you can teach it, like "dead mouse" for deadmau5'
      },
      {
        id: 'settings_transfer',
        name: 'Portable settings',
        text: 'Export every setting to a file or into a link to use on another device'
      }
    ]
  },
  {
    id: 'online',
    label: 'Online',
    entries: [
      {
        id: 'scrobbling',
        name: 'Last.fm scrobbling',
        text: 'Scrobble with strict or lax matching, set rules for what never gets scrobbled, and love tracks from the player bar'
      },
      {
        id: 'charts',
        name: 'Charts',
        text: 'With Last.fm connected, the home page can show your top tracks (or global top tracks)'
      },
      {
        id: 'radio',
        name: 'Internet radio',
        text: 'See what is popular, browse by genre or country, or search by name and narrow it down by codec and bitrate'
      },
      {
        id: 'remote',
        name: 'Remote control',
        text: 'Get a PIN on the device that is playing and enter it on another one. From there you can play, pause, skip, shuffle, repeat, change the volume, and manage the queue from anywhere in the world'
      },
      {
        id: 'go_offline',
        name: 'Works offline',
        text: 'And arguably, the most important feature of all: Xebrine works offline! Wow! God Bless Service Workers'
      }
    ]
  },
  {
    id: 'toys',
    label: 'Toys',
    entries: [
      {
        id: 'guess_song',
        name: 'Guess the song',
        text: 'Hear a clip from your own library and name it with four difficulty tiers'
      },
      {
        id: 'guess_album',
        name: 'Guess the album',
        text: 'Guess the name of an album based on its blurred cover art, every wrong guess makes it clearer but reduces your score'
      },
      {
        id: 'mosaic',
        name: 'Album cover mosaic',
        text: 'Build a wall out of your album covers, up to 72 columns by 84 rows (6048 covers!) and export it'
      }
    ]
  },
  {
    id: 'desktop',
    label: 'Desktop version',
    entries: [
      {
        id: 'native_scanner',
        name: 'Native scanner',
        text: 'Scans your folders itself instead of going through the browser, which is faster to a debatable degree'
      },
      {
        id: 'mpris',
        name: 'MPRIS',
        text: 'On Linux, your desktop can control the volume, shuffle and repeat as well as the usual playback'
      },
      {
        id: 'tray',
        name: 'Tray icon',
        text: 'Control playback and the volume from the system tray'
      }
    ]
  }
];
