import { describe, expect, it } from 'vitest';

import { EXAMPLE_LIST, findExample } from './example-patterns.ts';
import { ALL_PAGES, examplePageMeta, pageHead, pageMeta } from './site.ts';

describe('site metadata', () => {
  it('has a unique page per static route and example', () => {
    const paths = ALL_PAGES.map((page) => page.path);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths).toContain('/');
    expect(paths.filter((path) => path.startsWith('/examples/'))).toHaveLength(EXAMPLE_LIST.length);
  });

  it('looks pages up with or without a trailing slash', () => {
    expect(pageMeta('/about/')?.path).toBe('/about');
    expect(pageMeta('/about')?.path).toBe('/about');
    expect(pageMeta('/missing')).toBeUndefined();
  });

  it('describes examples', () => {
    const example = findExample('hex-color');
    expect(examplePageMeta('hex-color')?.description).toContain(example?.pattern);
    expect(examplePageMeta('nope')).toBeUndefined();
  });

  it('builds router head tags', () => {
    expect(pageHead(pageMeta('/'))).toEqual({
      meta: [
        { title: expect.stringContaining('Regex to Mermaid') as string },
        { name: 'description', content: expect.any(String) as string },
      ],
    });
    expect(pageHead(undefined)).toEqual({ meta: [] });
  });
});
