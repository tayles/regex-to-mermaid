import { describe, expect, it, vi } from 'vitest';

import { DEFAULT_FLAGS } from '../lib/regex-flags.ts';
import {
  createEditorStore,
  DEFAULT_SNAPSHOT,
  isDefaultState,
  readStoredSnapshot,
  snapshotOf,
  STORAGE_KEY,
} from './editor-store.ts';

function memoryStorage(initial: Record<string, string> = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => {
      map.set(key, value);
    },
    map,
  };
}

describe('editor store', () => {
  it('starts from saved state, then defaults', () => {
    const saved = { ...DEFAULT_SNAPSHOT, regexInput: 'saved', theme: 'forest' };
    const store = createEditorStore({
      storage: memoryStorage({ [STORAGE_KEY]: JSON.stringify(saved) }),
    });
    expect(snapshotOf(store.getState())).toEqual(saved);
    expect(snapshotOf(createEditorStore({ storage: undefined }).getState())).toEqual(
      DEFAULT_SNAPSHOT,
    );
  });

  it('persists user edits and reports them for the share URL', () => {
    const storage = memoryStorage();
    const store = createEditorStore({ storage });
    const sync = vi.fn<(snapshot: typeof DEFAULT_SNAPSHOT) => void>();
    store.setUrlSync(sync);

    store.getState().setRegexInput('abc');
    store.getState().toggleFlag('i');
    store.getState().setDirection('TD');

    expect(sync).toHaveBeenCalledTimes(3);
    expect(sync).toHaveBeenLastCalledWith(
      expect.objectContaining({
        regexInput: 'abc',
        direction: 'TD',
        flags: { ...DEFAULT_FLAGS, i: true },
      }),
    );
    expect(JSON.parse(storage.map.get(STORAGE_KEY) ?? '{}')).toMatchObject({ regexInput: 'abc' });
  });

  it('parses pasted /pattern/flags, replacing the previous flags', () => {
    const store = createEditorStore({ storage: undefined });
    store.getState().toggleFlag('m');
    store.getState().setRegexInputWithParsing('/x+/gi');
    expect(store.getState().regexInput).toBe('x+');
    expect(store.getState().flags).toEqual({ ...DEFAULT_FLAGS, g: true, i: true });
  });

  it('loads examples and share links without touching the URL', () => {
    const store = createEditorStore({ storage: undefined });
    const sync = vi.fn<() => void>();
    const unsubscribe = store.setUrlSync(sync);
    store.getState().loadExample('/a|b/');
    store.getState().hydrate({ ...DEFAULT_SNAPSHOT, regexInput: 'shared' });
    expect(sync).not.toHaveBeenCalled();
    expect(store.getState().regexInput).toBe('shared');
    unsubscribe();
    store.getState().setRegexInput('after');
    expect(sync).not.toHaveBeenCalled();
  });

  it('resets to the defaults', () => {
    const store = createEditorStore({ storage: undefined });
    store.getState().setTheme('dark');
    expect(isDefaultState(store.getState())).toBe(false);
    store.getState().reset();
    expect(isDefaultState(store.getState())).toBe(true);
  });

  it('ignores corrupt saved state', () => {
    expect(readStoredSnapshot('{nope')).toEqual(DEFAULT_SNAPSHOT);
    expect(
      readStoredSnapshot(JSON.stringify({ theme: 'neon', flavor: 'pcre', regexInput: 1 })),
    ).toEqual(DEFAULT_SNAPSHOT);
  });
});
