# Testing

- **Unit/component**: Vitest 5 + Testing Library. Preset in `tooling/vite-config/src/vitest.ts`;
  the jsdom setup stubs `matchMedia`, `ResizeObserver`, `scrollIntoView`, `getAnimations`.
  Colocate `X.test.ts(x)` with `X.ts(x)`.
- **Library** (`packages/core`): parser, renderer, theme and Unicode property tests run in the
  node environment. Generated docs (`EXAMPLES.md`, …) double as a visual regression check.
- **CLI** (`apps/cli`): unit tests call `runCLI()` directly; e2e specs spawn `node dist/cli.js`.
- **Web** (`apps/web`): `src/routes.test.tsx` mounts the real route tree with a memory history;
  Monaco and Mermaid are mocked (`src/test/mocks.tsx`) because jsdom cannot run them.
- **E2E**: Playwright, Chromium desktop + mobile emulation, against the production build served
  under the GitHub Pages base path; page tests run axe (`expectNoA11yViolations`).
- **Stories**: Ladle (`apps/design`), `*.stories.tsx` next to components.
- **Coverage**: `bun test:coverage` runs every package with the Vitest blob reporter, then
  `scripts/src/merge-coverage.ts` merges the blobs (`vitest --merge-reports`) into
  `coverage/index.html` and opens it. CI uploads per-package `lcov.info` from `test:ci`.
- **Performance**: Lighthouse CI (`bun run lighthouse` in `apps/web`). It audits the real
  production build and needs Google Chrome (set `CHROME_PATH` locally; GitHub runners have it).
