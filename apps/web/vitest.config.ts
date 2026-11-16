import { vitestPreset } from '@regex-to-mermaid/vite-config/vitest';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [
    tanstackRouter({
      target: 'react',
      autoCodeSplitting: false,
      routesDirectory: './src/routes',
      generatedRouteTree: './src/routeTree.gen.ts',
      disableLogging: true,
    }),
  ],
  test: vitestPreset({
    environment: 'jsdom',
    include: ['src/**/*.test.{ts,tsx}', 'build/**/*.test.ts'],
    coverageInclude: ['src/**/*.{ts,tsx}', 'build/**/*.ts'],
    coverageExclude: [
      'src/main.tsx',
      'src/routeTree.gen.ts',
      'src/components/PwaUpdater.tsx',
      'src/lib/monaco.ts',
      'src/components/MonacoEditorImpl.tsx',
    ],
  }),
});
