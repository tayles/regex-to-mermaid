import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

/**
 * Ladle 5.1 bundles Vite 6 (Vite 8 support is merged upstream but unreleased), so
 * this config deliberately stays minimal and does not use the shared Vite 8 preset.
 * Ladle injects its own React plugin; only Tailwind is added here.
 */
export default defineConfig({
  plugins: [tailwindcss()],
  server: { port: 3004, strictPort: true },
});
