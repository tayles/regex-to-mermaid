/**
 * Merges every package's Vitest blob report into a single coverage report.
 *
 *   turbo run test:coverage            # each package writes .vitest/blob/*.json
 *   bun run scripts/src/merge-coverage.ts [--open]
 */
import { copyFileSync, mkdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

import { blobTargetName, findBlobReports } from './lib/coverage-reports.ts';

const root = new URL('../../', import.meta.url).pathname;
const target = join(root, '.vitest/blob');
rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });

const blobs = findBlobReports(root);
if (blobs.length === 0) {
  console.error('No .vitest/blob reports found. Run `turbo run test:coverage` first.');
  process.exit(1);
}
for (const blob of blobs) {
  copyFileSync(blob, join(target, blobTargetName(root, blob)));
}
console.info(`Merging ${blobs.length} blob report(s)…`);

const merge = Bun.spawnSync(['bunx', 'vitest', 'run', '--merge-reports', '--coverage'], {
  cwd: root,
  stdio: ['inherit', 'inherit', 'inherit'],
});
if (merge.exitCode !== 0) {
  process.exit(merge.exitCode);
}
console.info(`\nHTML report: ${join(root, 'coverage/index.html')}`);
if (process.argv.includes('--open')) {
  Bun.spawn(['open', join(root, 'coverage/index.html')]);
}
