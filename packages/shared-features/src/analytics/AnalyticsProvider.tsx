import { PostHogProvider } from '@posthog/react';
import { posthog, type PostHog } from 'posthog-js';
import { createContext, type ReactNode, useContext, useMemo } from 'react';

import { type AnalyticsOptions, isAnalyticsEnabled, posthogConfig } from './config.ts';

export interface Analytics {
  enabled: boolean;
  capture: (event: string, properties?: Record<string, unknown>) => void;
  captureException: (error: unknown, properties?: Record<string, unknown>) => void;
}

const noop = (): void => {};
const NOOP_ANALYTICS: Analytics = { enabled: false, capture: noop, captureException: noop };

const AnalyticsContext = createContext<Analytics>(NOOP_ANALYTICS);

export function createAnalytics(client: PostHog): Analytics {
  return {
    enabled: true,
    capture: (event, properties) => {
      client.capture(event, properties);
    },
    captureException: (error, properties) => {
      client.captureException(error, properties);
    },
  };
}

export interface AnalyticsProviderProps extends AnalyticsOptions {
  children: ReactNode;
  /** Pre-initialised client (the extension passes its no-external build). */
  client?: PostHog;
}

/**
 * Initialises posthog-js once and provides it to `useAnalytics()` / `usePostHog()`.
 * With no key nothing is initialised and `useAnalytics()` returns no-op functions,
 * so dev/test/screenshot runs never send events.
 */
export function AnalyticsProvider({
  children,
  client,
  key,
  host,
  surface,
  version,
}: AnalyticsProviderProps) {
  const instance = useMemo(() => {
    if (client) {
      return client;
    }
    if (!isAnalyticsEnabled(key)) {
      return null;
    }
    return posthog.init(key, posthogConfig({ key, host, surface, version }));
  }, [client, key, host, surface, version]);

  const value = useMemo(() => (instance ? createAnalytics(instance) : NOOP_ANALYTICS), [instance]);

  if (!instance) {
    return <AnalyticsContext.Provider value={NOOP_ANALYTICS}>{children}</AnalyticsContext.Provider>;
  }
  return (
    <PostHogProvider client={instance}>
      <AnalyticsContext.Provider value={value}>{children}</AnalyticsContext.Provider>
    </PostHogProvider>
  );
}

/** Safe wrapper: works with or without a provider (no-op when analytics is off). */
export function useAnalytics(): Analytics {
  return useContext(AnalyticsContext);
}
