import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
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
});
