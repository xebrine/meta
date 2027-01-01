import { readFileSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const output_dir = 'webrine/meta';
const vendor_pattern = /\/node_modules\/(?!(?:cookie|set-cookie-parser|react-router-dom)\/)([^/]+)\//;
const runtime_pattern = /^\0(?:commonjsHelpers|vite\/preload-helper)\.js$/;
const entry_pattern = /^main\.tsx$/;
const bundle_pattern = /^app\.tsx$/;
const source_pattern = /^(?!\.\.\/|node_modules\/|\0)(.+)\.(?:[jt]sx?|json)$/;

const chunk_name = (id: string) => {
  const vendor = id.match(vendor_pattern);
  if (vendor) return `vendor.${vendor[1].replace('@', '')}`;
  if (runtime_pattern.test(id)) return 'runtime';
  const source_path = path.relative(import.meta.dirname, id.split('?')[0]).replaceAll(path.sep, '/');
  const source = source_path.match(source_pattern);
  if (!source || entry_pattern.test(source_path)) return;
  return `${bundle_pattern.test(source_path) ? 'bundle' : 'ondemand'}.${source[1].replaceAll('/', '.')}`;
};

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
        assetsDir: output_dir,
        cssMinify: false,
        rollupOptions: {
          output: {
            hashCharacters: 'hex',
            entryFileNames: `${output_dir}/bundle.main.[hash:15].js`,
            chunkFileNames: `${output_dir}/[name].[hash:15].js`,
            assetFileNames: ({ names }) =>
              `${output_dir}/${names[0]?.endsWith('.css') ? 'bundle.main' : '[name]'}.[hash:15][extname]`,
            onlyExplicitManualChunks: true,
            manualChunks: chunk_name
          }
        }
      }
}));
