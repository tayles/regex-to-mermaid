import { execFile } from 'node:child_process';
import { mkdtemp, readFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

import { expect, test } from '@playwright/test';

const exec = promisify(execFile);
const BIN = fileURLToPath(new URL('../dist/cli.js', import.meta.url));

async function run(args: string[]): Promise<{ code: number; stdout: string; stderr: string }> {
  try {
    const { stdout, stderr } = await exec('node', [BIN, ...args]);
    return { code: 0, stdout, stderr };
  } catch (error) {
    const e = error as { code?: number; stdout?: string; stderr?: string };
    return { code: e.code ?? 1, stdout: e.stdout ?? '', stderr: e.stderr ?? '' };
  }
}

test.describe('regex-to-mermaid cli', () => {
  test('prints help and version', async () => {
    const help = await run(['--help']);
    expect(help.code).toBe(0);
    expect(help.stdout).toContain('--direction');
    const version = await run(['--version']);
    expect(version.code).toBe(0);
    expect(version.stdout.trim()).toMatch(/^\d+\.\d+\.\d+/u);
  });

  test('renders a diagram to stdout with options', async () => {
    const lr = await run(['foo|bar']);
    expect(lr.code).toBe(0);
    expect(lr.stdout).toContain('graph LR');

    const td = await run(['^a+$', '--direction', 'TD', '--theme', 'dark']);
    expect(td.code).toBe(0);
    expect(td.stdout).toContain('graph TD');
  });

  test('writes the diagram to a file', async () => {
    const dir = await mkdtemp(join(tmpdir(), 'regex-to-mermaid-e2e-'));
    const file = join(dir, 'diagram.mmd');
    const result = await run(['[a-z]+', '-o', file]);
    expect(result.code).toBe(0);
    expect(await readFile(file, 'utf8')).toContain('graph LR');
  });

  test('fails with a clear error for bad input', async () => {
    const theme = await run(['abc', '--theme', 'nope']);
    expect(theme.code).not.toBe(0);
    expect(theme.stderr).toContain('Invalid theme');
    const missing = await run([]);
    expect(missing.code).not.toBe(0);
  });
});
