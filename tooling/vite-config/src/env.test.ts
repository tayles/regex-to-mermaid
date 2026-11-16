import { afterEach, describe, expect, it, vi } from 'vitest';

import { analyzeRequested, isCI, workerBudget } from './env.ts';

describe('env helpers', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it('detects CI from the CI variable', () => {
    vi.stubEnv('CI', 'true');
    expect(isCI()).toBe(true);
    expect(workerBudget()).toBe('100%');
  });

  it('leaves headroom locally', () => {
    vi.stubEnv('CI', '');
    expect(isCI()).toBe(false);
    expect(workerBudget()).toBe('50%');
  });

  it('only analyzes when ANALYZE=true', () => {
    vi.stubEnv('ANALYZE', 'true');
    expect(analyzeRequested()).toBe(true);
    vi.stubEnv('ANALYZE', 'false');
    expect(analyzeRequested()).toBe(false);
  });
});
