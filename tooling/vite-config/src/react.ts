import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import type { PluginOption } from 'vite';
import { analyzer } from 'vite-bundle-analyzer';

import { analyzeRequested } from './env.ts';

export interface ReactPresetOptions {
  /** React Compiler (babel-plugin-react-compiler). On by default across the repo. */
  compiler?: boolean;
  /** `@tailwindcss/vite`. On by default; Astro apps add it themselves. */
  tailwind?: boolean;
  /** Bundle analyzer. Defaults to `ANALYZE=true` (the `analyze:*` scripts set it). */
  analyze?: boolean;
  /** Port for the analyzer UI so several apps can be analyzed at once. */
  analyzerPort?: number;
}

/**
 * The Vite plugin stack every React app and library in the repo shares.
 * Order matters: TanStack's router plugin (added by the app) must come before `react()`.
 */
export function reactPreset(options: ReactPresetOptions = {}): PluginOption[] {
  const {
    compiler = true,
    tailwind = true,
    analyze = analyzeRequested(),
    analyzerPort = 8888,
  } = options;

  const plugins: PluginOption[] = [react()];

  if (compiler) {
    plugins.push(babel({ presets: [reactCompilerPreset()] }));
  }
  if (tailwind) {
    plugins.push(tailwindcss());
  }
  if (analyze) {
    plugins.push(
      analyzer({
        analyzerMode: 'server',
        analyzerPort,
        openAnalyzer: true,
        defaultSizes: 'gzip',
      }),
    );
  }

  return plugins;
}
