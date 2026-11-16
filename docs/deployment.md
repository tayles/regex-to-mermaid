# Deployment

Nothing deploys from a laptop. GitHub Actions does it on `main`.

## GitHub Pages (`apps/web`)

`main.yml` builds affected apps and, when `@regex-to-mermaid/web` (or anything it depends on,
such as `core`) changed, uploads `apps/web/dist` and deploys it with `actions/deploy-pages`.
One-off setup: repository **Settings → Pages → Source: GitHub Actions**.

The site is a project page at `https://tayles.github.io/regex-to-mermaid/`. For a custom domain,
set the `SITE` (origin, e.g. `https://regex-to-mermaid.com`) and `BASE_PATH` (`/`) repository
variables and add the domain in the Pages settings.

GitHub Pages only serves files, so the build writes:

- one `index.html` per page (home, examples, about, CLI, library, every example), each with its
  own title, description, canonical URL and Open Graph tags;
- `404.html`, the SPA fallback that serves `/vis/…` share links (GitHub returns it for unknown
  paths; the app then routes client-side);
- `sitemap.xml` and `robots.txt`;
- a Workbox service worker (offline support for the app shell).

## npm (`apps/cli`)

See [releases.md](releases.md).
