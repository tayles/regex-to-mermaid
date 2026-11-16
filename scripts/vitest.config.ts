import { vitestPreset } from '@regex-to-mermaid/vite-config/vitest';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: vitestPreset({ environment: 'node', coverageExclude: ['src/*.ts', '!src/lib/**'] }),
});
