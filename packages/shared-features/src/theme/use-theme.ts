import { useEffect, useSyncExternalStore } from 'react';

import {
  type ThemeStore,
  themeStore,
  useSetThemePreference,
  useThemePreference,
} from './theme-store.ts';
import {
  applyTheme,
  DARK_MEDIA_QUERY,
  type ResolvedTheme,
  resolveTheme,
  type ThemePreference,
} from './theme.ts';

const subscribeToSystem = (onChange: () => void): (() => void) => {
  if (typeof window === 'undefined') {
    return () => {};
  }
  const mql = window.matchMedia(DARK_MEDIA_QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
};

const getSystemSnapshot = (): boolean =>
  typeof window !== 'undefined' && window.matchMedia(DARK_MEDIA_QUERY).matches;

export function useSystemPrefersDark(): boolean {
  return useSyncExternalStore(subscribeToSystem, getSystemSnapshot, () => false);
}

export interface UseThemeResult {
  preference: ThemePreference;
  resolved: ResolvedTheme;
  setPreference: (preference: ThemePreference) => void;
}

/** Reads the preference + system setting and returns the resolved theme. */
export function useTheme(store: ThemeStore = themeStore): UseThemeResult {
  const preference = useThemePreference(store);
  const setPreference = useSetThemePreference(store);
  const prefersDark = useSystemPrefersDark();
  return { preference, resolved: resolveTheme(preference, prefersDark), setPreference };
}

/**
 * Keeps `<html data-theme>` in sync. Mount once near the root of each React app.
 * Astro pages use the inline script instead (no flash before hydration).
 */
export function useApplyTheme(store: ThemeStore = themeStore, enabled = true): ResolvedTheme {
  const { resolved } = useTheme(store);
  useEffect(() => {
    if (enabled) {
      applyTheme(resolved);
    }
  }, [resolved, enabled]);
  return resolved;
}
