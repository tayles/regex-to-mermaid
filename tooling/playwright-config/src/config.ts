import { defineConfig, devices, type PlaywrightTestConfig, type Project } from '@playwright/test';

export const DESKTOP_VIEWPORT = { width: 1440, height: 900 } as const;
export const MOBILE_VIEWPORT = { width: 390, height: 844 } as const;

const isCI = process.env['CI'] === 'true' || process.env['CI'] === '1';

/** Screenshot specs (`*.shot.ts`) only run when the screenshots pipeline asks for them. */
export const screenshotsEnabled = (): boolean => process.env['SCREENSHOTS'] === '1';

export interface BaseConfigOptions {
  /** Fixed port for this app (see the port table in docs/scripts.md). */
  port: number;
  /** Command that serves the production build on `port` (e.g. `bun run preview`). */
  command: string;
  /** Directory with the `*.spec.ts` and `*.shot.ts` files. Default `./e2e`. */
  testDir?: string;
  /** Extra projects (e.g. the extension's persistent-context project). */
  projects?: Project[];
  /** Replace the default chromium + mobile projects entirely. */
  replaceProjects?: boolean;
  /** Skip the webServer block (CLI tests spawn their own binary). */
  noServer?: boolean;
  /** Extra Playwright config merged last. */
  overrides?: Partial<PlaywrightTestConfig>;
}

/**
 * Shared Playwright configuration.
 * - Chromium desktop + Chromium mobile emulation by default (no WebKit/Firefox).
 * - `*.shot.ts` live in a separate `screenshots` project that only exists when
 *   `SCREENSHOTS=1`, so `bun e2e` never touches baselines.
 * - Snapshot names omit the platform: baselines are only ever produced inside the
 *   Playwright Docker image so they are identical everywhere.
 */
export function defineBaseConfig(options: BaseConfigOptions): PlaywrightTestConfig {
  const {
    port,
    command,
    testDir = './e2e',
    projects = [],
    replaceProjects = false,
    noServer = false,
    overrides = {},
  } = options;
  const baseURL = `http://localhost:${port}`;

  const defaultProjects: Project[] = [
    {
      name: 'chromium',
      testIgnore: /.*\.shot\.ts/,
      use: { ...devices['Desktop Chrome'], viewport: { ...DESKTOP_VIEWPORT } },
    },
    {
      name: 'mobile',
      testIgnore: /.*\.shot\.ts/,
      use: { ...devices['Pixel 7'], viewport: { ...MOBILE_VIEWPORT } },
    },
  ];

  const screenshotProject: Project = {
    name: 'screenshots',
    testMatch: /.*\.shot\.ts/,
    retries: 0,
    use: {
      ...devices['Desktop Chrome'],
      viewport: { ...DESKTOP_VIEWPORT },
      deviceScaleFactor: 1,
    },
  };

  return defineConfig({
    testDir,
    fullyParallel: true,
    forbidOnly: isCI,
    retries: isCI ? 2 : 0,
    workers: screenshotsEnabled() ? 1 : isCI ? 2 : '50%',
    reporter: isCI ? [['github'], ['html', { open: 'never' }]] : [['list']],
    timeout: 30_000,
    expect: {
      timeout: 5_000,
      toHaveScreenshot: {
        maxDiffPixelRatio: 0.01,
        animations: 'disabled',
        caret: 'hide',
        scale: 'css',
      },
    },
    snapshotPathTemplate: '{testDir}/../screenshots/{arg}{ext}',
    ...overrides,
    use: {
      baseURL,
      trace: 'on-first-retry',
      screenshot: 'only-on-failure',
      colorScheme: 'light',
      locale: 'en-GB',
      timezoneId: 'UTC',
      // Merged rather than replaced, so an app can override one option (e.g. baseURL).
      ...overrides.use,
    },
    projects: [
      ...(replaceProjects ? [] : defaultProjects),
      ...projects,
      ...(screenshotsEnabled() ? [screenshotProject] : []),
    ],
    ...(noServer
      ? {}
      : {
          webServer: {
            command,
            url: overrides.use?.baseURL ?? baseURL,
            reuseExistingServer: !isCI,
            timeout: 120_000,
            stdout: 'ignore',
            stderr: 'pipe',
          },
        }),
  });
}
