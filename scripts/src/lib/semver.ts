export type Bump = 'patch' | 'minor' | 'major';

export const BUMPS: readonly Bump[] = ['patch', 'minor', 'major'];

export function isBump(value: string): value is Bump {
  return (BUMPS as readonly string[]).includes(value);
}

export function bumpVersion(version: string, bump: Bump): string {
  const match = /^(\d+)\.(\d+)\.(\d+)(?:-.+)?$/u.exec(version.trim());
  if (!match) {
    throw new Error(`Not a semver version: "${version}"`);
  }
  const [, major = '0', minor = '0', patch = '0'] = match;
  switch (bump) {
    case 'major':
      return `${Number(major) + 1}.0.0`;
    case 'minor':
      return `${major}.${Number(minor) + 1}.0`;
    case 'patch':
      return `${major}.${minor}.${Number(patch) + 1}`;
  }
}

export const RELEASE_TARGETS = ['cli'] as const;
export type ReleaseTarget = (typeof RELEASE_TARGETS)[number];

export function isReleaseTarget(value: string): value is ReleaseTarget {
  return (RELEASE_TARGETS as readonly string[]).includes(value);
}

/**
 * Git tag for a release. The npm package has always been tagged `vX.Y.Z`, so the
 * CLI (the only release target) keeps that scheme.
 */
export function releaseTag(_target: ReleaseTarget, version: string): string {
  return `v${version}`;
}

/**
 * Repo-relative package.json files whose versions move together for a target.
 * `packages/core` embeds its version in generated diagrams, so it tracks the CLI.
 */
export const RELEASE_PACKAGES: Readonly<Record<ReleaseTarget, readonly string[]>> = {
  cli: ['apps/cli/package.json', 'packages/core/package.json'],
};
