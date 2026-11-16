import { vi } from 'vitest';

/** Installs a controllable `window.matchMedia` for theme tests. */
export function mockMatchMedia(initialDark = false): { setDark(dark: boolean): void } {
  let dark = initialDark;
  const listeners = new Set<() => void>();
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: query.includes('dark') ? dark : false,
      media: query,
      onchange: null,
      addEventListener: (_: string, cb: () => void) => listeners.add(cb),
      removeEventListener: (_: string, cb: () => void) => listeners.delete(cb),
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    })),
  );
  return {
    setDark(next) {
      dark = next;
      for (const cb of listeners) {
        cb();
      }
    },
  };
}
