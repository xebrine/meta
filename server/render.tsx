import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App, { type Pages } from '../app';
import { AboutPage } from '../pages/about';
import { DownloadPage } from '../pages/download';
import { FaqPage } from '../pages/faq';
import { FeaturesPage } from '../pages/features';
import { HomePage } from '../pages/home';
import { HotkeysPage } from '../pages/hotkeys';
import { NotFoundPage } from '../pages/not_found';
import { get_page_meta } from '../utils/page_meta';

const pages: Pages = {
  home: HomePage,
  features: FeaturesPage,
  download: DownloadPage,
  hotkeys: HotkeysPage,
  faq: FaqPage,
  about: AboutPage,
  not_found: NotFoundPage
};

function escape_html(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function render_page(template: string, url: URL): { html: string; status: number } {
  const pathname = url.pathname.replace(/\/{2,}/g, '/');
  const meta = get_page_meta(pathname);
  const values: Record<string, string> = {
    title: escape_html(meta.title),
    description: escape_html(meta.description),
    canonical: escape_html(meta.canonical),
    app_html: renderToString(
      <StaticRouter location={pathname + url.search}>
        <App pages={pages} />
      </StaticRouter>
    )
  };
  return {
    html: template.replace(/\{\{(\w+)\}\}/g, (match, key: string) => values[key] ?? match),
    status: meta.status
  };
}
