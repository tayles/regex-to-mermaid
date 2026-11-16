import { defineConfig } from 'bunup';

/**
 * Two entries: the executable (`#!/usr/bin/env node`) and the library with
 * .d.ts output. The workspace library (`@regex-to-mermaid/core`) is bundled in,
 * so the published package only depends on `@eslint-community/regexpp` and `commander`.
 */
export default defineConfig({
  entry: ['src/cli.ts', 'src/index.ts'],
  outDir: 'dist',
  format: ['esm'],
  target: 'node',
  dts: { entry: ['src/index.ts'] },
  splitting: true,
  clean: true,
  noExternal: ['@regex-to-mermaid/core'],
});
