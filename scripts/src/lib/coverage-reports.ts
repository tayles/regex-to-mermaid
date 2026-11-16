import { readdirSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SKIP = new Set(['node_modules', '.git', 'dist', 'dist-e2e', 'coverage', '.turbo', '.astro']);

/** Finds every `.vitest/blob/*.json` blob report below `root` (excluding dependencies/build output). */
export function findBlobReports(root: string, maxDepth = 4): string[] {
  const found: string[] = [];
  const walk = (dir: string, depth: number): void => {
    if (depth > maxDepth) {
      return;
    }
    for (const entry of readdirSync(dir)) {
      if (SKIP.has(entry)) {
        continue;
      }
      const full = join(dir, entry);
      if (!statSync(full).isDirectory()) {
        continue;
      }
      if (entry === '.vitest') {
        const blobDir = join(full, 'blob');
        if (statSync(blobDir, { throwIfNoEntry: false })?.isDirectory()) {
          for (const file of readdirSync(blobDir)) {
            if (file.endsWith('.json')) {
              found.push(join(blobDir, file));
            }
          }
        }
        continue;
      }
      walk(full, depth + 1);
    }
  };
  walk(root, 0);
  return found.toSorted();
}

/** Unique destination name for a blob: `<workspace-path-with-dashes>--<file>`. */
export function blobTargetName(root: string, blobPath: string): string {
  const rel = relative(root, blobPath).split(sep);
  const workspace = rel.slice(0, rel.indexOf('.vitest')).join('-') || 'root';
  return `${workspace}--${rel.at(-1) ?? 'blob.json'}`;
}
