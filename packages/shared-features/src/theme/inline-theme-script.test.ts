import { afterEach, describe, expect, it } from 'vitest';

import { mockMatchMedia } from '../test/match-media.ts';
import { THEME_INLINE_SCRIPT } from './inline-theme-script.ts';
import { THEME_STORAGE_KEY } from './theme.ts';

const run = (): string | null => {
  // oxlint-disable-next-line typescript/no-implied-eval -- executing the inline script is the point
  new Function(THEME_INLINE_SCRIPT)();
  return document.documentElement.getAttribute('data-theme');
};

describe('THEME_INLINE_SCRIPT', () => {
  afterEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  it('uses the system preference when nothing is stored', () => {
    mockMatchMedia(true);
    expect(run()).toBe('dark');
  });

  it('reads the zustand persisted shape', () => {
    mockMatchMedia(true);
    localStorage.setItem(
      THEME_STORAGE_KEY,
      JSON.stringify({ state: { preference: 'light' }, version: 0 }),
    );
    expect(run()).toBe('light');
  });

  it('never throws on garbage', () => {
    mockMatchMedia(false);
    localStorage.setItem(THEME_STORAGE_KEY, '{not json');
    expect(run()).toBe('light');
  });
});
