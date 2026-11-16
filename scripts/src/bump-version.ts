/**
 * Bump the package.json versions for a release (the CLI and the library it bundles).
 *
 *   bun run scripts/src/bump-version.ts --target cli --bump patch
 *
 * Prints `version=…` and `tag=…` and, when GITHUB_OUTPUT is set, appends them there.
 */
import { appendFile, readFile, writeFile } from 'node:fs/promises';
import { parseArgs } from 'node:util';

import {
  bumpVersion,
  isBump,
  isReleaseTarget,
  RELEASE_PACKAGES,
  releaseTag,
} from './lib/semver.ts';

const { values } = parseArgs({
  options: {
    target: { type: 'string' },
    bump: { type: 'string', default: 'patch' },
    'dry-run': { type: 'boolean', default: false },
  },
});

const target = values.target ?? '';
const bump = values.bump;
if (!isReleaseTarget(target)) {
  throw new Error(`--target must be cli (got "${target}")`);
}
if (!isBump(bump)) {
  throw new Error(`--bump must be one of patch, minor, major (got "${bump}")`);
}

const files = RELEASE_PACKAGES[target].map((path) => new URL(`../../${path}`, import.meta.url));
const [primary] = files;
if (!primary) {
  throw new Error(`No package.json configured for ${target}`);
}
const pkg = JSON.parse(await readFile(primary, 'utf8')) as { version: string };
const next = bumpVersion(pkg.version, bump);
const tag = releaseTag(target, next);

if (!values['dry-run']) {
  for (const file of files) {
    const raw = await readFile(file, 'utf8');
    const current = (JSON.parse(raw) as { version: string }).version;
    if (current !== pkg.version) {
      throw new Error(`${file.pathname} is at ${current}, expected ${pkg.version}`);
    }
    await writeFile(file, raw.replace(`"version": "${current}"`, `"version": "${next}"`));
  }
}

const output = `version=${next}\ntag=${tag}\nprevious=${pkg.version}\n`;
process.stdout.write(output);
if (process.env['GITHUB_OUTPUT']) {
  await appendFile(process.env['GITHUB_OUTPUT'], output);
}
