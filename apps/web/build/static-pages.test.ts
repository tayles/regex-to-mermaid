import { describe, expect, it } from 'vitest';

import {
  pageFile,
  pageUrl,
  renderHead,
  replaceHead,
  robotsTxt,
  sitemapXml,
  type StaticPagesOptions,
} from './static-pages.ts';

const options: StaticPagesOptions = {
  site: 'https://example.github.io',
  base: '/repo/',
  siteName: 'Site',
  ogImage: 'og.png',
  pages: [
    { path: '/', title: 'Home', description: 'Home page', priority: 1 },
    { path: '/about', title: 'About "us" <b>', description: 'About', priority: 0.5 },
  ],
  homeJsonLd: { '@type': 'WebApplication' },
};

describe('static pages', () => {
  it('maps router paths to URLs and files', () => {
    expect(pageUrl(options, '/')).toBe('https://example.github.io/repo/');
    expect(pageUrl(options, '/about')).toBe('https://example.github.io/repo/about/');
    expect(pageFile('/')).toBe('index.html');
    expect(pageFile('/examples/x')).toBe('examples/x/index.html');
  });

  it('renders escaped head tags with canonical and Open Graph data', () => {
    const [, about] = options.pages;
    const head = renderHead(options, about ?? options.pages[0]!);
    expect(head).toContain('<title>About &quot;us&quot; &lt;b&gt;</title>');
    expect(head).toContain('<link rel="canonical" href="https://example.github.io/repo/about/" />');
    expect(head).toContain('content="https://example.github.io/repo/og.png"');
    expect(head).not.toContain('application/ld+json');
  });

  it('adds JSON-LD to the home page and noindex to the fallback', () => {
    const home = options.pages[0]!;
    expect(renderHead(options, home)).toContain('"url":"https://example.github.io/repo/"');
    const fallback = renderHead(options, home, { noindex: true });
    expect(fallback).toContain('noindex');
    expect(fallback).not.toContain('canonical');
  });

  it('replaces only the managed head block', () => {
    const html = `<head><meta charset="UTF-8" />${renderHead(options, options.pages[0]!)}</head>`;
    const replaced = replaceHead(html, '<!--app-head:start--><title>X</title><!--app-head:end-->');
    expect(replaced).toBe(
      '<head><meta charset="UTF-8" /><!--app-head:start--><title>X</title><!--app-head:end--></head>',
    );
    expect(() => replaceHead('<head></head>', '')).toThrow(/head block/u);
  });

  it('writes a sitemap and robots.txt', () => {
    expect(sitemapXml(options)).toContain(
      '<loc>https://example.github.io/repo/about/</loc><priority>0.5</priority>',
    );
    expect(robotsTxt(options)).toContain('Sitemap: https://example.github.io/repo/sitemap.xml');
  });
});
