import { fileURLToPath } from 'node:url';

import { THEME_INLINE_SCRIPT } from '@regex-to-mermaid/shared-features/theme/inline-script';
import { reactPreset } from '@regex-to-mermaid/vite-config/react';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

import { staticPages } from './build/static-pages.ts';
import { ALL_PAGES, DEFAULT_DESCRIPTION, SITE_NAME } from './src/lib/site.ts';

const PORT = 3000;

/** `monaco-editor`'s exports map only covers `.js`; its stylesheets are imported by path. */
const MONACO_ESM = fileURLToPath(new URL('node_modules/monaco-editor/esm/vs', import.meta.url));

/** GitHub Pages project site: https://tayles.github.io/regex-to-mermaid/ unless overridden. */
const site = process.env['SITE'] ?? 'https://tayles.github.io';
const base =
  `/${(process.env['BASE_PATH'] ?? '/regex-to-mermaid/').replace(/^\/+|\/+$/gu, '')}/`.replace(
    /^\/\/$/u,
    '/',
  );

/** Injects the no-flash theme script before anything renders. */
const themeInline = (): Plugin => ({
  name: 'regex-to-mermaid:theme-inline',
  transformIndexHtml: () => [
    { tag: 'script', children: THEME_INLINE_SCRIPT, injectTo: 'head-prepend' },
  ],
});

export default defineConfig(({ mode }) => ({
  base,
  plugins: [
    tanstackRouter({ target: 'react', autoCodeSplitting: true }),
    ...reactPreset({ analyzerPort: 8889 }),
    themeInline(),
    staticPages({
      site,
      base,
      siteName: SITE_NAME,
      pages: ALL_PAGES,
      ogImage: 'og-image.png',
      homeJsonLd: {
        '@context': 'https://schema.org',
        '@type': 'WebApplication',
        name: SITE_NAME,
        description: DEFAULT_DESCRIPTION,
        applicationCategory: 'DeveloperApplication',
        operatingSystem: 'Any',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
    }),
    VitePWA({
      registerType: 'autoUpdate',
      // Registered from <PwaUpdater/> in production builds only.
      injectRegister: false,
      includeAssets: ['favicon.ico', 'icons/icon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        id: base,
        name: SITE_NAME,
        short_name: 'Regex Visualizer',
        description:
          'Visualize and understand regular expressions through interactive Mermaid diagrams.',
        start_url: base,
        scope: base,
        display: 'standalone',
        orientation: 'any',
        theme_color: '#18AF5E',
        background_color: '#ffffff',
        categories: ['developer-tools', 'utilities', 'productivity'],
        icons: [
          { src: 'icons/icon-64.png', sizes: '64x64', type: 'image/png' },
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          {
            src: 'icons/maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
        shortcuts: [
          { name: 'New Regex', short_name: 'New', url: base },
          { name: 'Examples', short_name: 'Examples', url: `${base}examples/` },
        ],
      },
      workbox: {
        // Precache the shell; Monaco and Mermaid chunks are large, so they are cached on first use.
        globPatterns: ['**/*.{css,html,svg,png,ico,webmanifest,woff2}', 'assets/index-*.js'],
        globIgnores: ['og-image.png'],
        navigateFallback: `${base}index.html`,
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true,
        runtimeCaching: [
          {
            urlPattern: ({ url, sameOrigin }) =>
              sameOrigin && url.pathname.startsWith(`${base}assets/`),
            handler: 'CacheFirst',
            options: {
              cacheName: 'assets',
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 30 },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
      devOptions: { enabled: false },
    }),
  ],
  resolve: {
    alias: [{ find: /^monaco-editor\/(.+\.css)$/u, replacement: `${MONACO_ESM}/$1` }],
  },
  worker: { format: 'es' },
  server: { port: PORT, strictPort: true },
  preview: { port: PORT, strictPort: true },
  build: { sourcemap: mode === 'production' ? 'hidden' : true },
}));
