#!/usr/bin/env node

import { runCLI } from './cli-utils.ts';

runCLI(process.argv).catch((error: unknown) => {
  console.error('Error:', error instanceof Error ? error.message : error);
  process.exit(1);
});
