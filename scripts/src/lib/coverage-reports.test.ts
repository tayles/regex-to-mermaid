import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { blobTargetName, findBlobReports } from './coverage-reports.ts';

describe('coverage reports', () => {
  it('finds blob reports and skips build/dependency folders', () => {
    const root = mkdtempSync(join(tmpdir(), 'cov-'));
    mkdirSync(join(root, 'apps/app/.vitest/blob'), { recursive: true });
    writeFileSync(join(root, 'apps/app/.vitest/blob/blob-1.json'), '{}');
    mkdirSync(join(root, 'node_modules/x/.vitest/blob'), { recursive: true });
    writeFileSync(join(root, 'node_modules/x/.vitest/blob/blob.json'), '{}');
    mkdirSync(join(root, 'packages/ui/dist/.vitest/blob'), { recursive: true });
    writeFileSync(join(root, 'packages/ui/dist/.vitest/blob/blob.json'), '{}');
    const found = findBlobReports(root);
    expect(found).toEqual([join(root, 'apps/app/.vitest/blob/blob-1.json')]);
    expect(blobTargetName(root, found[0] ?? '')).toBe('apps-app--blob-1.json');
  });
});
