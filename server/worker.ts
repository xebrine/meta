import template from '../dist/public/index.html?raw';
import { render_page } from './render';

export default {
  fetch(request: Request): Response {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, HEAD' } });
    }
    const { html, status } = render_page(template, new URL(request.url));
    return new Response(request.method === 'HEAD' ? null : html, {
      status,
      headers: { 'content-type': 'text/html; charset=utf-8' }
    });
  }
};
