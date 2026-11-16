import { DEFAULT_OPTIONS } from '@regex-to-mermaid/core/types';
import { create } from 'zustand';

import { EXAMPLE_LIST } from '../lib/example-patterns.ts';
import { parseRegexInput } from '../lib/parse-regex.ts';
import {
  DEFAULT_FLAGS,
  flagsEqual,
  type RegexFlag,
  type RegexFlags,
  toRegexFlags,
} from '../lib/regex-flags.ts';
import { type EditorSnapshot, isDirection, isFlavor, isTheme } from '../lib/share-url.ts';

export const STORAGE_KEY = 'regex-to-mermaid-state';

export const DEFAULT_REGEX = parseRegexInput(EXAMPLE_LIST[0]?.pattern ?? '').pattern;

export const DEFAULT_SNAPSHOT: Readonly<EditorSnapshot> = {
  regexInput: DEFAULT_REGEX,
  flavor: DEFAULT_OPTIONS.flavor,
  theme: DEFAULT_OPTIONS.theme,
  direction: DEFAULT_OPTIONS.direction,
  flags: DEFAULT_FLAGS,
};

export interface EditorState extends EditorSnapshot {
  /** Typing in the editor. */
  setRegexInput: (value: string) => void;
  /** Pasting/selecting `/pattern/flags`: strips the slashes and replaces the flags. */
  setRegexInputWithParsing: (value: string) => void;
  setFlavor: (value: EditorSnapshot['flavor']) => void;
  setTheme: (value: EditorSnapshot['theme']) => void;
  setDirection: (value: EditorSnapshot['direction']) => void;
  setFlags: (value: RegexFlags) => void;
  toggleFlag: (flag: RegexFlag) => void;
  reset: () => void;
  /** Loads `/pattern/flags` without touching the URL (example pages keep their own URL). */
  loadExample: (value: string) => void;
  /** Replaces the whole state from a share link, without touching the URL. */
  hydrate: (snapshot: EditorSnapshot) => void;
}

/** Called after every user change so the URL can become a share link. */
export type UrlSync = (snapshot: EditorSnapshot) => void;

export interface EditorStoreOptions {
  storage?: Pick<Storage, 'getItem' | 'setItem'> | undefined;
}

export function snapshotOf(state: EditorSnapshot): EditorSnapshot {
  const { regexInput, flavor, theme, direction, flags } = state;
  return { regexInput, flavor, theme, direction, flags };
}

export function isDefaultState(state: EditorSnapshot): boolean {
  return (
    state.regexInput === DEFAULT_SNAPSHOT.regexInput &&
    state.flavor === DEFAULT_SNAPSHOT.flavor &&
    state.theme === DEFAULT_SNAPSHOT.theme &&
    state.direction === DEFAULT_SNAPSHOT.direction &&
    flagsEqual(state.flags, DEFAULT_SNAPSHOT.flags)
  );
}

/** Parses persisted state defensively: anything unexpected falls back to the defaults. */
export function readStoredSnapshot(raw: string | null): EditorSnapshot {
  if (!raw) {
    return { ...DEFAULT_SNAPSHOT };
  }
  try {
    const data = JSON.parse(raw) as Partial<Record<keyof EditorSnapshot, unknown>>;
    return {
      regexInput: typeof data.regexInput === 'string' ? data.regexInput : DEFAULT_REGEX,
      flavor:
        typeof data.flavor === 'string' && isFlavor(data.flavor)
          ? data.flavor
          : DEFAULT_SNAPSHOT.flavor,
      theme:
        typeof data.theme === 'string' && isTheme(data.theme) ? data.theme : DEFAULT_SNAPSHOT.theme,
      direction:
        typeof data.direction === 'string' && isDirection(data.direction)
          ? data.direction
          : DEFAULT_SNAPSHOT.direction,
      flags: toRegexFlags(data.flags),
    };
  } catch {
    return { ...DEFAULT_SNAPSHOT };
  }
}

const browserStorage = (): Pick<Storage, 'getItem' | 'setItem'> | undefined => {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage;
  } catch {
    return undefined;
  }
};

function flagsFromInput(value: string): { regexInput: string; flags: RegexFlags } {
  const parsed = parseRegexInput(value);
  return { regexInput: parsed.pattern, flags: { ...DEFAULT_FLAGS, ...parsed.flags } };
}

export function createEditorStore(options: EditorStoreOptions = {}) {
  const storage = 'storage' in options ? options.storage : browserStorage();
  let urlSync: UrlSync | null = null;

  const store = create<EditorState>()((set, get) => {
    const save = (): void => {
      try {
        storage?.setItem(STORAGE_KEY, JSON.stringify(snapshotOf(get())));
      } catch (error) {
        console.error('Failed to save editor state', error);
      }
    };

    /** A user edit: persist and turn the URL into a share link. */
    const update = (changes: Partial<EditorSnapshot>): void => {
      set(changes);
      save();
      urlSync?.(snapshotOf(get()));
    };

    let initial: EditorSnapshot = { ...DEFAULT_SNAPSHOT };
    try {
      initial = readStoredSnapshot(storage?.getItem(STORAGE_KEY) ?? null);
    } catch {
      // Storage can throw (privacy modes); keep the defaults.
    }

    return {
      ...initial,
      setRegexInput: (regexInput) => update({ regexInput }),
      setRegexInputWithParsing: (value) => update(flagsFromInput(value)),
      setFlavor: (flavor) => update({ flavor }),
      setTheme: (theme) => update({ theme }),
      setDirection: (direction) => update({ direction }),
      setFlags: (flags) => update({ flags }),
      toggleFlag: (flag) => update({ flags: { ...get().flags, [flag]: !get().flags[flag] } }),
      reset: () => update({ ...DEFAULT_SNAPSHOT }),
      loadExample: (value) => {
        set(flagsFromInput(value));
        save();
      },
      hydrate: (snapshot) => {
        set(snapshotOf(snapshot));
        save();
      },
    };
  });

  return Object.assign(store, {
    /** Registers (or clears, with `null`) the URL updater. Returns an unsubscribe. */
    setUrlSync(fn: UrlSync | null): () => void {
      urlSync = fn;
      return () => {
        if (urlSync === fn) {
          urlSync = null;
        }
      };
    },
  });
}

export type EditorStore = ReturnType<typeof createEditorStore>;

export const useEditorStore: EditorStore = createEditorStore();
