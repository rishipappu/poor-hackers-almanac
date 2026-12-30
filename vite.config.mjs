import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset paths, so the build works under /poor-hackers-almanac/ on
  // GitHub Pages as well as at the root of a local server.
  base: './',
  plugins: [react()],
  server: { port: 3000 },
  build: { outDir: 'build' },
});
