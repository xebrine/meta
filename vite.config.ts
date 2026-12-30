import { readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function dev_ssr(): Plugin {
  return {
    name: 'xebrine-dev-ssr',
    configureServer(server) {
      return () => {
        server.middlewares.use(async (req, res, next) => {
          try {
            const url = new URL(req.originalUrl ?? '/', 'http://localhost');
            const template = await server.transformIndexHtml(url.pathname, readFileSync('index.html', 'utf8'));
            const { render_page } = await server.ssrLoadModule('/server/render.tsx');
            const { html, status } = render_page(template, url);
            res.writeHead(status, { 'content-type': 'text/html; charset=utf-8' });
            res.end(html);
          } catch (error) {
            next(error);
          }
        });
      };
    }
  };
}

export default defineConfig(({ isSsrBuild }) => ({
  appType: 'custom',
  plugins: [react(), dev_ssr()],
  ssr: isSsrBuild
    ? { target: 'webworker', noExternal: true, resolve: { conditions: ['workerd', 'module', 'browser', 'production'] } }
    : {
        noExternal: ['react-router', 'react-router-dom'],
        resolve: { conditions: ['module-sync', 'module', 'node', 'development|production'] }
      },
  build: isSsrBuild
    ? {
        outDir: 'dist',
        emptyOutDir: false,
        copyPublicDir: false,
        rollupOptions: { output: { entryFileNames: 'worker.js' } }
      }
    : {
        outDir: 'dist/public',
        cssMinify: false,
        rollupOptions: {
          output: {
            hashCharacters: 'hex',
            entryFileNames: 'i/xebrine/scripts/[name]_[hash].js',
            chunkFileNames: 'i/xebrine/modules/xe_[name]_[hash].js',
            assetFileNames(assetInfo) {
              const name = assetInfo.names?.[0] ?? '';
              if (name.endsWith('.css')) return 'i/xebrine/css/meta_[hash][extname]';
              const stem = name.replace(/\.[^./]+$/, '') || 'asset';
              return `assets/${stem}_[hash][extname]`;
            }
          }
        }
      }
}));
