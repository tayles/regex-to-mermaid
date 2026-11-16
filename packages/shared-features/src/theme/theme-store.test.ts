import { describe, expect, it } from 'vitest';
import type { StateStorage } from 'zustand/middleware';

import { createThemeStore } from './theme-store.ts';
import { THEME_STORAGE_KEY } from './theme.ts';

const memory = (
  seed: Record<string, string> = {},
): StateStorage & { data: Map<string, string> } => {
  const data = new Map(Object.entries(seed));
  return {
    data,
    getItem: (k) => data.get(k) ?? null,
    setItem: (k, v) => {
      data.set(k, v);
    },
    removeItem: (k) => {
      data.delete(k);
    },
  };
};

describe('createThemeStore', () => {
  it('defaults to system and persists changes', () => {
    const storage = memory();
    const store = createThemeStore(storage);
    expect(store.getState().preference).toBe('system');
    store.getState().setPreference('dark');
    const raw = storage.data.get(THEME_STORAGE_KEY) ?? '';
    expect(JSON.parse(raw)).toMatchObject({ state: { preference: 'dark' } });
  });

  it('hydrates a valid persisted preference', () => {
    const storage = memory({
      [THEME_STORAGE_KEY]: JSON.stringify({ state: { preference: 'light' }, version: 0 }),
    });
    expect(createThemeStore(storage).getState().preference).toBe('light');
  });

  it('ignores corrupt persisted values', () => {
    const storage = memory({
      [THEME_STORAGE_KEY]: JSON.stringify({ state: { preference: 'neon' }, version: 0 }),
    });
    expect(createThemeStore(storage).getState().preference).toBe('system');
  });
});
