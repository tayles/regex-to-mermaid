import { act, renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { useIsMobile } from './use-mobile.ts';

function stubViewport(width: number) {
  const listeners = new Set<EventListenerOrEventListenerObject>();
  vi.stubGlobal('innerWidth', width);
  vi.stubGlobal(
    'matchMedia',
    vi.fn<(query: string) => Partial<MediaQueryList>>((query) => ({
      matches: false,
      media: query,
      addEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
        listeners.add(listener);
      },
      removeEventListener: (_type: string, listener: EventListenerOrEventListenerObject) => {
        listeners.delete(listener);
      },
    })),
  );
  return {
    resize: (next: number) => {
      vi.stubGlobal('innerWidth', next);
      const event = new Event('change');
      for (const listener of listeners) {
        if (typeof listener === 'function') {
          listener(event);
        } else {
          listener.handleEvent(event);
        }
      }
    },
  };
}

describe('useIsMobile', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('is true below the 768px breakpoint and follows changes', () => {
    const viewport = stubViewport(375);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
    act(() => viewport.resize(1024));
    expect(result.current).toBe(false);
  });

  it('is false on desktop widths', () => {
    stubViewport(1440);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
  });
});
