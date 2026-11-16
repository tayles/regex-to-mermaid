import { vitestPreset } from '@regex-to-mermaid/vite-config/vitest';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: vitestPreset({ environment: 'jsdom' }),
});
