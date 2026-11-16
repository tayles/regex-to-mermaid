import { describe, expect, it } from 'vitest';

import { expectedFiles, ICON_TARGETS, iconFileName } from './targets.ts';

describe('icon targets', () => {
  it('formats file names', () => {
    expect(iconFileName('icon-{size}.png', 48)).toBe('icon-48.png');
  });

  it('lists every produced file for the web app', () => {
    const web = ICON_TARGETS.find((t) => t.dir.includes('apps/web'));
    expect(web && expectedFiles(web)).toEqual([
      'icon-64.png',
      'icon-192.png',
      'icon-512.png',
      'maskable-512.png',
      'apple-touch-icon.png',
      'icon.svg',
    ]);
  });

  it('covers the sizes PWAs require', () => {
    const web = ICON_TARGETS.find((t) => t.dir.includes('apps/web'));
    expect(web?.sizes).toEqual(expect.arrayContaining([192, 512]));
  });
});
