export interface ScreenshotArgs {
  /** Apps to run (`web`, `cli`). Empty = all. */
  filters: string[];
  /** Forwarded to Playwright `--grep` / used to pick CLI commands. */
  grep: string | undefined;
  /** Rewrite baselines instead of comparing. */
  update: boolean;
  /** Skip Docker (already inside the container, e.g. CI). */
  noDocker: boolean;
  /** Only apps affected since the base ref (uses `turbo ls --affected`). */
  affected: boolean;
}

export const SCREENSHOT_APPS = ['web', 'cli'] as const;
export type ScreenshotApp = (typeof SCREENSHOT_APPS)[number];

/** Workspace package name for an app folder (the CLI is published as `regex-to-mermaid`). */
export function appPackageName(app: ScreenshotApp): string {
  return app === 'cli' ? 'regex-to-mermaid' : `@regex-to-mermaid/${app}`;
}

export function parseScreenshotArgs(argv: readonly string[]): ScreenshotArgs {
  const args: ScreenshotArgs = {
    filters: [],
    grep: undefined,
    update: false,
    noDocker: false,
    affected: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i] ?? '';
    const next = (): string => {
      const v = argv[i + 1];
      if (v === undefined) {
        throw new Error(`${arg} needs a value`);
      }
      i += 1;
      return v;
    };
    if (arg === '--filter' || arg === '-f') {
      args.filters.push(next());
    } else if (arg.startsWith('--filter=')) {
      args.filters.push(arg.slice('--filter='.length));
    } else if (arg === '--grep' || arg === '-g') {
      args.grep = next();
    } else if (arg.startsWith('--grep=')) {
      args.grep = arg.slice('--grep='.length);
    } else if (arg === '--update' || arg === '-u') {
      args.update = true;
    } else if (arg === '--no-docker') {
      args.noDocker = true;
    } else if (arg === '--affected') {
      args.affected = true;
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  for (const f of args.filters) {
    if (!(SCREENSHOT_APPS as readonly string[]).includes(f)) {
      throw new Error(`Unknown app "${f}". Expected one of ${SCREENSHOT_APPS.join(', ')}`);
    }
  }
  return args;
}

/** Turbo invocation for one app's `screenshots` task. */
export function turboScreenshotCommand(
  app: ScreenshotApp,
  args: Pick<ScreenshotArgs, 'grep' | 'update'>,
): string[] {
  const cmd = ['turbo', 'run', 'screenshots', `--filter=${appPackageName(app)}`, '--'];
  if (args.update) {
    cmd.push('--update-snapshots');
  }
  if (args.grep) {
    cmd.push('--grep', args.grep);
  }
  return cmd;
}

/** Which apps to run after applying `--filter` and `--affected`. */
export function selectApps(
  args: ScreenshotArgs,
  affectedPackages: readonly string[] | null,
): ScreenshotApp[] {
  let apps: ScreenshotApp[] = args.filters.length
    ? (args.filters as ScreenshotApp[])
    : [...SCREENSHOT_APPS];
  if (args.affected && affectedPackages) {
    apps = apps.filter((app) => affectedPackages.includes(appPackageName(app)));
  }
  return apps;
}
