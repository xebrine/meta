export interface Screen {
  id: string;
  label: string;
  alt: string;
  width: number;
  height: number;
}

export const SCREENS: Screen[] = [
  {
    id: 'home',
    label: 'Home',
    alt: 'The home page of Xebrine',
    width: 1920,
    height: 1080
  },
  {
    id: 'fullscreen',
    label: 'Fullscreen',
    alt: 'The fullscreen player',
    width: 1920,
    height: 1080
  },
  {
    id: 'lyrics',
    label: 'Lyrics',
    alt: 'The lyrics page, with the current line being highlighted word by word',
    width: 1920,
    height: 1080
  },
  {
    id: 'lyrics_share',
    label: 'Lyrics sharer',
    alt: 'The lyrics image creator, with four selected lines and a preview',
    width: 1920,
    height: 1080
  },
  {
    id: 'albums',
    label: 'Albums',
    alt: 'The albums page, showing a grid of album covers',
    width: 1920,
    height: 1080
  },
  {
    id: 'playlist',
    label: 'Playlists',
    alt: 'A playlist being presented in the playlist page',
    width: 1920,
    height: 1080
  }
];

export function screenPath(id: string): string {
  return `/i/xebrine/screens/${id}.png`;
}

export function screenThumbPath(id: string): string {
  return `/i/xebrine/screens/${id}_small.png`;
}
