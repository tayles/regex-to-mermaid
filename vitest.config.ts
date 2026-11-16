import { defineConfig } from 'vitest/config';

/**
 * Root config is only used by `bun test:coverage`, which merges the blob
 * reports every package wrote (`turbo run test:coverage`) into one HTML report.
 * Day-to-day tests run per package through `turbo run test`.
 */
export default defineConfig({
  test: {
    coverage: {
      provider: 'v8',
      reportsDirectory: './coverage',
      reporter: ['text-summary', 'html', 'lcov'],
      exclude: [
        '**/*.stories.tsx',
        '**/*.test.{ts,tsx}',
        '**/*.shot.ts',
        '**/*.d.ts',
        '**/routeTree.gen.ts',
        '**/e2e/**',
        '**/node_modules/**',
      ],
    },
  },
});
