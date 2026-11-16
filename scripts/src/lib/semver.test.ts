import { describe, expect, it } from 'vitest';

import { bumpVersion, isBump, isReleaseTarget, RELEASE_PACKAGES, releaseTag } from './semver.ts';

describe('bumpVersion', () => {
  it('bumps each component and resets lower ones', () => {
    expect(bumpVersion('1.2.3', 'patch')).toBe('1.2.4');
    expect(bumpVersion('1.2.3', 'minor')).toBe('1.3.0');
    expect(bumpVersion('1.2.3', 'major')).toBe('2.0.0');
  });

  it('drops prerelease suffixes', () => {
    expect(bumpVersion('1.2.3-beta.1', 'patch')).toBe('1.2.4');
  });

  it('rejects garbage', () => {
    expect(() => bumpVersion('v1', 'patch')).toThrow(/semver/u);
  });
});

describe('guards', () => {
  it('validates bumps and targets', () => {
    expect(isBump('minor')).toBe(true);
    expect(isBump('huge')).toBe(false);
    expect(isReleaseTarget('cli')).toBe(true);
    expect(isReleaseTarget('web')).toBe(false);
  });

  it('formats release tags', () => {
    expect(releaseTag('cli', '0.1.0')).toBe('v0.1.0');
  });

  it('bumps the core library alongside the cli', () => {
    expect(RELEASE_PACKAGES.cli).toEqual(['apps/cli/package.json', 'packages/core/package.json']);
  });
});
