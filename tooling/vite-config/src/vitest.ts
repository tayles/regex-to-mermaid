import type { ViteUserConfig } from 'vitest/config';

import { isCI, workerBudget } from './env.ts';

type TestConfig = NonNullable<ViteUserConfig['test']>;

export interface VitestPresetOptions {
  /** `jsdom` for React/DOM code, `node` for everything else. */
  environment: 'jsdom' | 'node';
  /** Extra setup files, appended after the shared one. */
  setupFiles?: string[];
  /** Override the default `src/**` test glob. */
  include?: string[];
  /** Extra coverage excludes (stories, generated files, …). */
  coverageExclude?: string[];
  /** Override the default `src/**` coverage include. */
  coverageInclude?: string[];
}

const SHARED_SETUP = new URL('./vitest-setup.ts', import.meta.url).pathname;

/**
 * Vitest `test` block shared by every package. Coverage uses v8 and reports
 * text + html + lcov so `test:ci` (lcov) and `test:coverage` (html) need no extra flags.
 */
export function vitestPreset(options: VitestPresetOptions): TestConfig {
  const {
    environment,
    setupFiles = [],
    include = ['src/**/*.test.{ts,tsx}'],
    coverageInclude = ['src/**/*.{ts,tsx}'],
    coverageExclude = [],
  } = options;

  return {
    environment,
    include,
    globals: false,
    passWithNoTests: true,
    clearMocks: true,
    restoreMocks: true,
    maxWorkers: workerBudget(),
    // CI runners are slower and run under coverage instrumentation; give interaction-heavy
    // component tests room without masking real hangs locally.
    testTimeout: isCI() ? 20_000 : 5_000,
    hookTimeout: isCI() ? 20_000 : 10_000,
    setupFiles: environment === 'jsdom' ? [SHARED_SETUP, ...setupFiles] : setupFiles,
    css: false,
    coverage: {
      provider: 'v8',
      reportsDirectory: './coverage',
      reporter: ['text', 'html', 'lcov'],
      include: coverageInclude,
      exclude: [
        '**/*.stories.tsx',
        '**/*.test.{ts,tsx}',
        '**/*.shot.ts',
        '**/*.d.ts',
        '**/routeTree.gen.ts',
        '**/index.ts',
        ...coverageExclude,
      ],
    },
  };
}
