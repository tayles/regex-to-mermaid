import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

import type { Plugin } from 'vite';

import type { PageMeta } from '../src/lib/site.ts';

/**
 * GitHub Pages only serves files, so this plugin turns the SPA into one static HTML
 * file per known page (correct status, title, description, canonical and Open Graph
 * tags for crawlers and link previews), plus `404.html` (the SPA fallback that serves
 * `/vis/…` share links), `sitemap.xml` and `robots.txt`.
 */
export interface StaticPagesOptions {
  /** Canonical origin, e.g. `https://tayles.github.io`. */
  site: string;
  /** Vite `base`, with leading and trailing slashes. */
  base: string;
  siteName: string;
  pages: readonly PageMeta[];
  /** Open Graph image, relative to `base`. */
  ogImage: string;
  /** Extra JSON-LD for the home page. */
  homeJsonLd?: Record<string, unknown>;
}

const HEAD_START = '<!--app-head:start-->';
const HEAD_END = '<!--app-head:end-->';

const escapeHtml = (value: string): string =>
  value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');

/** Absolute URL of a router path, with the trailing slash GitHub Pages redirects to. */
export function pageUrl(options: Pick<StaticPagesOptions, 'site' | 'base'>, path: string): string {
  const relative = path === '/' ? '' : `${path.replace(/^\/|\/$/gu, '')}/`;
  return `${options.site.replace(/\/$/u, '')}${options.base}${relative}`;
}

/** Output file for a router path, e.g. `/about` → `about/index.html`. */
export function pageFile(path: string): string {
  return path === '/' ? 'index.html' : `${path.replace(/^\/|\/$/gu, '')}/index.html`;
}

export function renderHead(
  options: StaticPagesOptions,
  page: PageMeta,
  extra: { noindex?: boolean } = {},
): string {
  const url = pageUrl(options, page.path);
  const image = `${options.site.replace(/\/$/u, '')}${options.base}${options.ogImage}`;
  const tags = [
    `<title>${escapeHtml(page.title)}</title>`,
    `<meta name="description" content="${escapeHtml(page.description)}" />`,
    extra.noindex
      ? '<meta name="robots" content="noindex" />'
      : `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${escapeHtml(options.siteName)}" />`,
    `<meta property="og:title" content="${escapeHtml(page.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(page.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    `<meta name="twitter:title" content="${escapeHtml(page.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(page.description)}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
  ];
  if (page.path === '/' && options.homeJsonLd && !extra.noindex) {
    const json = JSON.stringify({ ...options.homeJsonLd, url }).replaceAll('<', '\\u003c');
    tags.push(`<script type="application/ld+json">${json}</script>`);
  }
  return `${HEAD_START}\n    ${tags.join('\n    ')}\n    ${HEAD_END}`;
}

/** Swaps the managed head block of an HTML document. */
export function replaceHead(html: string, head: string): string {
  const start = html.indexOf(HEAD_START);
  const end = html.indexOf(HEAD_END);
  if (start === -1 || end === -1) {
    throw new Error('static-pages: managed head block not found in index.html');
  }
  return html.slice(0, start) + head + html.slice(end + HEAD_END.length);
}

export function sitemapXml(options: StaticPagesOptions): string {
  const urls = options.pages
    .map(
      (page) =>
        `  <url><loc>${escapeHtml(pageUrl(options, page.path))}</loc><priority>${page.priority.toFixed(1)}</priority></url>`,
    )
    .join('\n');
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

export function robotsTxt(options: StaticPagesOptions): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${pageUrl(options, '/')}sitemap.xml\n`;
}

export function staticPages(options: StaticPagesOptions): Plugin {
  const home = options.pages.find((page) => page.path === '/');
  if (!home) {
    throw new Error('static-pages: a page with path "/" is required');
  }
  let outDir = 'dist';

  return {
    name: 'regex-to-mermaid:static-pages',
    configResolved(config) {
      outDir = join(config.root, config.build.outDir);
    },
    transformIndexHtml: (html) => html.replace('<!--app-head-->', renderHead(options, home)),
    async writeBundle() {
      const template = await readFile(join(outDir, 'index.html'), 'utf8');
      const write = async (file: string, content: string): Promise<void> => {
        const target = join(outDir, file);
        await mkdir(dirname(target), { recursive: true });
        await writeFile(target, content);
      };
      for (const page of options.pages) {
        if (page.path !== '/') {
          await write(pageFile(page.path), replaceHead(template, renderHead(options, page)));
        }
      }
      await write('404.html', replaceHead(template, renderHead(options, home, { noindex: true })));
      await write('sitemap.xml', sitemapXml(options));
      await write('robots.txt', robotsTxt(options));
    },
  };
}
