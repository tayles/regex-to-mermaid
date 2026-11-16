import { defineConfig } from 'vitest/config';

import { vitestPreset } from './src/vitest.ts';

export default defineConfig({
  test: vitestPreset({ environment: 'node' }),
});
