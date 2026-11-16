import { describe, expect, it } from 'vitest';

import { DEFAULT_POSTHOG_HOST, isAnalyticsEnabled, posthogConfig } from './config.ts';

describe('isAnalyticsEnabled', () => {
  it('requires a non-empty key', () => {
    expect(isAnalyticsEnabled(undefined)).toBe(false);
    expect(isAnalyticsEnabled('  ')).toBe(false);
    expect(isAnalyticsEnabled('phc_x')).toBe(true);
  });
});

describe('posthogConfig', () => {
  it('turns on error tracking and web vitals with the US default host', () => {
    const cfg = posthogConfig({ key: 'k', surface: 'app' });
    expect(cfg.api_host).toBe(DEFAULT_POSTHOG_HOST);
    expect(cfg.capture_exceptions).toBe(true);
    expect(cfg.capture_performance).toEqual({ web_vitals: true });
    expect(cfg.disable_external_dependency_loading).toBeUndefined();
  });

  it('hardens the extension surfaces', () => {
    const panel = posthogConfig({ key: 'k', surface: 'ext-panel' }, 'shared-id');
    expect(panel.disable_external_dependency_loading).toBe(true);
    expect(panel.persistence).toBe('localStorage');
    expect(panel.bootstrap).toEqual({ distinctID: 'shared-id' });

    const worker = posthogConfig({ key: 'k', surface: 'ext-worker' });
    expect(worker.persistence).toBe('memory');
    expect(worker.autocapture).toBe(false);
    expect(worker.capture_pageview).toBe(false);
  });
});
