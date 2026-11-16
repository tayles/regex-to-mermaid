import { describe, expect, it } from 'vitest';

import {
  appPackageName,
  parseScreenshotArgs,
  selectApps,
  turboScreenshotCommand,
} from './screenshot-args.ts';

describe('parseScreenshotArgs', () => {
  it('parses filters, grep and flags', () => {
    const args = parseScreenshotArgs([
      '--filter',
      'web',
      '--filter=cli',
      '--grep=home',
      '-u',
      '--no-docker',
      '--affected',
    ]);
    expect(args).toEqual({
      filters: ['web', 'cli'],
      grep: 'home',
      update: true,
      noDocker: true,
      affected: true,
    });
  });

  it('rejects unknown apps and flags', () => {
    expect(() => parseScreenshotArgs(['--filter', 'nope'])).toThrow(/Unknown app/u);
    expect(() => parseScreenshotArgs(['--wat'])).toThrow(/Unknown argument/u);
    expect(() => parseScreenshotArgs(['--grep'])).toThrow(/needs a value/u);
  });
});

describe('appPackageName', () => {
  it('maps app folders to workspace package names', () => {
    expect(appPackageName('web')).toBe('@regex-to-mermaid/web');
    expect(appPackageName('cli')).toBe('regex-to-mermaid');
  });
});

describe('turboScreenshotCommand', () => {
  it('forwards update and grep after --', () => {
    expect(turboScreenshotCommand('web', { update: true, grep: 'home' })).toEqual([
      'turbo',
      'run',
      'screenshots',
      '--filter=@regex-to-mermaid/web',
      '--',
      '--update-snapshots',
      '--grep',
      'home',
    ]);
  });
});

describe('selectApps', () => {
  it('defaults to every app', () => {
    expect(selectApps(parseScreenshotArgs([]), null)).toEqual(['web', 'cli']);
  });

  it('intersects filters with affected packages', () => {
    const args = parseScreenshotArgs(['--affected', '--filter', 'web', '--filter', 'cli']);
    expect(selectApps(args, ['regex-to-mermaid', '@regex-to-mermaid/core'])).toEqual(['cli']);
  });
});
