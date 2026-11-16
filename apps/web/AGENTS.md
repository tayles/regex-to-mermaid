# apps/web — agent notes

- The online visualizer: Vite + TanStack Router (file routes in `src/routes`), deployed to GitHub
  Pages as a project site. Everything is served under `BASE_PATH` (default `/regex-to-mermaid/`);
  use router `Link`s and `import.meta.env.BASE_URL`, never hard-coded root-relative URLs.
- Every URL ends in `/` (`trailingSlash: 'always'`) to match the static files GitHub Pages serves.
- `build/static-pages.ts` writes one HTML file per page in `src/lib/site.ts` (title, description,
  canonical, Open Graph), plus `404.html` (SPA fallback for `/vis/…` share links), `sitemap.xml` and
  `robots.txt`. New pages need an entry in `STATIC_PAGES` and a `head: () => pageHead(…)`.
- The editor routes (`/`, `/examples/$slug/`, `/vis/…/`) share the pathless `_editor` layout so the
  editor stays mounted; edits rewrite the URL into a share link (`src/lib/share-url.ts`, format
  `/vis/<flavor>/<theme>/<direction>/<deflated base64url pattern + flags>/`).
- Monaco and Mermaid are bundled (no CDN) and always loaded with dynamic `import()`. When upgrading
  Monaco, regenerate `src/lib/monaco-editor-core.ts` from `monaco-editor/esm/vs/index.js`.
- jsdom cannot run Monaco or Mermaid: route tests mock them (`src/test/mocks.tsx`).
