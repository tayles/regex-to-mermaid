/**
 * Screenshot pipeline. Runs each app's `screenshots` task inside the Playwright
 * container image (Docker or Podman) so baselines are byte-identical on every OS and in CI.
 *
 *   bun screenshots                      # compare all apps against baselines
 *   bun screenshots --filter app -g home # one app, one spec
 *   bun screenshots:update               # rewrite baselines
 *   bun screenshots --no-docker          # already inside the container (CI)
 *   CONTAINER_RUNTIME=podman bun screenshots   # force a runtime (default: docker, then podman)
 */
import { spawnSync } from 'node:child_process';

import { pickContainerRuntime } from './lib/container-runtime.ts';
import {
  parseScreenshotArgs,
  type ScreenshotApp,
  selectApps,
  turboScreenshotCommand,
} from './lib/screenshot-args.ts';

const IMAGE = 'regex-to-mermaid-screenshots';
const ROOT = new URL('../../', import.meta.url).pathname;
const args = parseScreenshotArgs(process.argv.slice(2));

function run(cmd: string[], env: NodeJS.ProcessEnv = {}): number {
  console.info(`$ ${cmd.join(' ')}`);
  const [bin = '', ...rest] = cmd;
  const result = spawnSync(bin, rest, {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, ...env },
  });
  return result.status ?? 1;
}

function affectedPackages(): string[] | null {
  if (!args.affected) {
    return null;
  }
  const result = spawnSync('bunx', ['turbo', 'ls', '--affected', '--output=json'], {
    cwd: ROOT,
    encoding: 'utf8',
  });
  if (result.status !== 0) {
    throw new Error(`turbo ls --affected failed:\n${result.stderr}`);
  }
  const parsed = JSON.parse(result.stdout) as { packages: { items: { name: string }[] } };
  return parsed.packages.items.map((p) => p.name);
}

function runInDocker(): number {
  const runtime = pickContainerRuntime(process.env, (bin) => Bun.which(bin) !== null);
  const build = run([runtime, 'build', '-f', 'Dockerfile.screenshots', '-t', IMAGE, '.']);
  if (build !== 0) {
    return build;
  }
  const mounts: string[] = [];
  for (const app of selectApps(args, null)) {
    mounts.push('-v', `${ROOT}apps/${app}/screenshots:/work/apps/${app}/screenshots`);
  }
  const forwarded = process.argv.slice(2).filter((a) => a !== '--no-docker');
  return run([
    runtime,
    'run',
    '--rm',
    '--init',
    '--ipc=host',
    '-e',
    'CI=true',
    '-e',
    'SCREENSHOTS=1',
    ...mounts,
    IMAGE,
    'bun',
    'run',
    'scripts/src/screenshots.ts',
    '--no-docker',
    ...forwarded,
  ]);
}

function runLocally(): number {
  const apps: ScreenshotApp[] = selectApps(args, affectedPackages());
  if (apps.length === 0) {
    console.info('No affected apps with screenshots.');
    return 0;
  }
  let status = 0;
  for (const app of apps) {
    const code = run(['bunx', ...turboScreenshotCommand(app, args)], { SCREENSHOTS: '1' });
    status = status || code;
  }
  return status;
}

process.exit(args.noDocker ? runLocally() : runInDocker());
