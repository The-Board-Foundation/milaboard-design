import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const pages = ['introduction', 'installation', 'color', 'typography', 'button', 'input', 'select', 'textarea', 'badge', 'banner', 'panel', 'tabs', 'segmented-control', 'row', 'divider'];

export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist/site',
    rollupOptions: { input: ['index.html', ...pages.map(page => `docs/${page}/index.html`)] },
  },
});
