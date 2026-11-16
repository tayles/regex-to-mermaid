import { EXAMPLE_LIST } from './example-patterns.ts';

/**
 * Site-wide SEO data. Plain TypeScript (no React) so both the routes (`head`) and the
 * build plugin that writes one static HTML file per page (`build/static-pages.ts`) use it.
 */
export const SITE_NAME = 'Regex to Mermaid Visualizer';
export const SITE_TAGLINE = 'Visualize regular expressions as interactive Mermaid diagrams';
export const REPO_URL = 'https://github.com/tayles/regex-to-mermaid';
export const NPM_URL = 'https://www.npmjs.com/package/regex-to-mermaid';

export const DEFAULT_DESCRIPTION =
  'Convert and visualize regular expressions as interactive Mermaid diagrams. Free online tool to understand, debug, and explain complex regex patterns with clear flowcharts.';

export interface PageMeta {
  /** Router path without the base path, e.g. `/about`. */
  path: string;
  title: string;
  description: string;
  /** Sitemap priority. */
  priority: number;
}

export const STATIC_PAGES: readonly PageMeta[] = [
  {
    path: '/',
    title: 'Regex to Mermaid Visualizer | Convert Regular Expressions to Diagrams',
    description:
      'Free online regex visualizer that converts regular expressions into interactive Mermaid flowcharts. Understand complex patterns, debug regex, and learn with visual diagrams.',
    priority: 1,
  },
  {
    path: '/examples',
    title: 'Regex Examples | Email, URL, Phone, Date & More Patterns | Regex to Mermaid',
    description: `Browse ${EXAMPLE_LIST.length} regular expression examples including email validation, URL matching, phone numbers, dates, passwords, and Unicode patterns, each with a visual Mermaid diagram.`,
    priority: 0.9,
  },
  {
    path: '/about',
    title: 'About Regex to Mermaid | Regex Visualization Tool',
    description:
      'Regex to Mermaid is an open-source TypeScript library, CLI and online tool that converts regular expressions into clear, visual Mermaid flowcharts.',
    priority: 0.8,
  },
  {
    path: '/cli-usage',
    title: 'CLI Tool | Convert Regex to Mermaid from the Command Line | Regex to Mermaid',
    description:
      'Install and use the regex-to-mermaid CLI to convert regular expressions to Mermaid diagrams from your terminal. Perfect for documentation and automation.',
    priority: 0.7,
  },
  {
    path: '/typescript-library',
    title: 'TypeScript Library | Integrate Regex to Mermaid in Your App | Regex to Mermaid',
    description:
      'Use the regex-to-mermaid TypeScript/JavaScript library to programmatically convert regular expressions to Mermaid diagrams.',
    priority: 0.7,
  },
];

export function examplePageMeta(slug: string): PageMeta | undefined {
  const example = EXAMPLE_LIST.find((e) => e.slug === slug);
  if (!example) {
    return undefined;
  }
  return {
    path: `/examples/${slug}`,
    title: `${example.description} | Regex Example with Visual Diagram | Regex to Mermaid`,
    description: `Learn and visualize the regular expression pattern for ${example.description.toLowerCase()}. Pattern: ${example.pattern} - see it as an interactive Mermaid flowchart.`,
    priority: 0.6,
  };
}

/** Every page that gets a static HTML file and a sitemap entry. */
export const ALL_PAGES: readonly PageMeta[] = [
  ...STATIC_PAGES,
  ...EXAMPLE_LIST.flatMap((example) => examplePageMeta(example.slug) ?? []),
];

export function pageMeta(path: string): PageMeta | undefined {
  const normalised = path === '/' ? '/' : path.replace(/\/+$/u, '');
  return ALL_PAGES.find((page) => page.path === normalised);
}

export const NOT_FOUND_TITLE = '404 - Page Not Found | Regex to Mermaid';

/** TanStack Router `head()` result for a page (title + description). */
export function pageHead(meta: PageMeta | undefined): {
  meta: ({ title: string } | { name: string; content: string })[];
} {
  return {
    meta: meta ? [{ title: meta.title }, { name: 'description', content: meta.description }] : [],
  };
}
