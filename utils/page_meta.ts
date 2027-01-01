const SITE_URL = 'https://meta.xebrine.com';

interface PageMeta {
  title: string;
  description: string;
  canonical: string;
  status: number;
}

const HOME_DESCRIPTION =
  'Xebrine ("zeh-brine") is a highly customizable power-user desktop-focused PWA music and radio player designed for larger collections and long listening sessions';

const PAGES: Record<string, { title: string; description: string }> = {
  '/': { title: 'Xebrine: plays music.', description: HOME_DESCRIPTION },
  '/features': { title: 'Features / Xebrine', description: 'Everything Xebrine can do' },
  '/download': {
    title: 'Download / Xebrine',
    description: 'Download Xebrine for Linux and Windows or open it in your browser'
  },
  '/hotkeys': { title: 'Hotkeys / Xebrine', description: 'The keyboard shortcuts in Xebrine' },
  '/faq': { title: 'FAQ / Xebrine', description: 'Questions about Xebrine, answered' },
  '/about': { title: 'About / Xebrine', description: 'What Xebrine is and where it came from' }
};

export function get_page_meta(pathname: string): PageMeta {
  const path = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const page = PAGES[path];
  return {
    title: page?.title ?? '404 / Xebrine',
    description: page?.description ?? HOME_DESCRIPTION,
    canonical: `${SITE_URL}${path}`,
    status: page ? 200 : 404
  };
}
