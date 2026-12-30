import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from '../app';
import { get_page_meta } from '../utils/page_meta';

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
        <App />
      </StaticRouter>
    )
  };
  return {
    html: template.replace(/\{\{(\w+)\}\}/g, (match, key: string) => values[key] ?? match),
    status: meta.status
  };
}
