import { createStore, type StoreApi, useStore } from 'zustand';
import { createJSONStorage, persist, type StateStorage } from 'zustand/middleware';

import { isThemePreference, THEME_STORAGE_KEY, type ThemePreference } from './theme.ts';

export interface ThemeState {
  preference: ThemePreference;
  setPreference: (preference: ThemePreference) => void;
}

export type ThemeStore = StoreApi<ThemeState>;

const memoryStorage = (): StateStorage => {
  const map = new Map<string, string>();
  return {
    getItem: (name) => map.get(name) ?? null,
    setItem: (name, value) => {
      map.set(name, value);
    },
    removeItem: (name) => {
      map.delete(name);
    },
  };
};

const defaultStorage = (): StateStorage => {
  try {
    if (typeof localStorage !== 'undefined') {
      return localStorage;
    }
  } catch {
    // Access can throw in sandboxed/private contexts.
  }
  return memoryStorage();
};

/**
 * Creates a persisted theme store. Pass a custom {@link StateStorage}
 * (e.g. `createChromeStorage()`) for the extension; defaults to localStorage.
 */
export function createThemeStore(storage: StateStorage = defaultStorage()): ThemeStore {
  return createStore<ThemeState>()(
    persist(
      (set) => ({
        preference: 'system',
        setPreference: (preference) => set({ preference }),
      }),
      {
        name: THEME_STORAGE_KEY,
        storage: createJSONStorage(() => storage),
        partialize: (state) => ({ preference: state.preference }),
        merge: (persisted, current) => {
          const candidate = (persisted as Partial<ThemeState> | undefined)?.preference;
          return {
            ...current,
            preference: isThemePreference(candidate) ? candidate : current.preference,
          };
        },
      },
    ),
  );
}

/** Shared default store for apps that use localStorage. */
export const themeStore: ThemeStore = createThemeStore();

export function useThemePreference(store: ThemeStore = themeStore): ThemePreference {
  return useStore(store, (s) => s.preference);
}

export function useSetThemePreference(store: ThemeStore = themeStore): ThemeState['setPreference'] {
  return useStore(store, (s) => s.setPreference);
}
