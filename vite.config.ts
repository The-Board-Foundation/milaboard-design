import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { allDocSlugs } from './site/pages/slugs';

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist/site',
    rollupOptions: { input: ['index.html', ...allDocSlugs.map(page => `docs/${page}/index.html`)] },
  },
});
