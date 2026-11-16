import type { PostHogConfig } from 'posthog-js';

export type AnalyticsSurface = 'web' | 'app' | 'ext-panel' | 'ext-worker';

export interface AnalyticsOptions {
  /** Project API key. Empty/undefined disables analytics entirely. */
  key: string | undefined;
  /** Ingestion host. Defaults to the US cloud. */
  host?: string | undefined;
  surface: AnalyticsSurface;
  /** App version attached to every event (release correlation). */
  version?: string | undefined;
}

export const DEFAULT_POSTHOG_HOST = 'https://us.i.posthog.com';

export function isAnalyticsEnabled(key: string | undefined): key is string {
  return typeof key === 'string' && key.trim().length > 0;
}

/**
 * posthog-js config shared by every surface. Error tracking and web vitals are
 * on everywhere; the extension disables anything that loads remote scripts or
 * relies on a document (worker) and keeps a shared distinct_id via `bootstrap`.
 */
export function posthogConfig(
  options: AnalyticsOptions,
  distinctId?: string,
): Partial<PostHogConfig> {
  const base: Partial<PostHogConfig> = {
    api_host: options.host ?? DEFAULT_POSTHOG_HOST,
    defaults: '2026-05-30',
    capture_exceptions: true,
    capture_performance: { web_vitals: true },
    person_profiles: 'identified_only',
    loaded: (ph) => {
      ph.register({
        surface: options.surface,
        ...(options.version ? { app_version: options.version } : {}),
      });
    },
  };

  if (options.surface === 'ext-panel' || options.surface === 'ext-worker') {
    Object.assign(base, {
      disable_external_dependency_loading: true,
      disable_session_recording: true,
      disable_surveys: true,
      persistence: options.surface === 'ext-worker' ? 'memory' : 'localStorage',
      autocapture: options.surface === 'ext-panel',
      capture_pageview: options.surface === 'ext-panel',
      ...(distinctId ? { bootstrap: { distinctID: distinctId } } : {}),
    } satisfies Partial<PostHogConfig>);
  }

  return base;
}
