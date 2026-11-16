# Scripts

Root scripts are thin wrappers over `turbo run <task>` (so results are cached) plus
root-only tools. Every workspace implements the same task names:

| Task                                 | Meaning                                          |
| ------------------------------------ | ------------------------------------------------ |
| `dev`                                | Dev server / watch build                         |
| `build`                              | Production build                                 |
| `preview`                            | Serve or run the production build (`prod:*`)     |
| `fmt` / `fmt:check`                  | oxfmt                                            |
| `lint` / `lint:check`                | oxlint `--fix` + typecheck / report only         |
| `typecheck`                          | `tsc --noEmit` (TS 7)                            |
| `check` / `fix`                      | fmt:check + lint:check + typecheck / fmt + lint  |
| `test` / `test:ci` / `test:coverage` | Vitest / + lcov / + html                         |
| `e2e` / `e2e:ui`                     | Playwright (apps only)                           |
| `screenshots`                        | Playwright screenshot project (freeze for cli)   |
| `analyze`                            | vite-bundle-analyzer (bunup size report for cli) |
| `clean`                              | Remove build/test output                         |

Root-level files (configs, workflows, docs) are outside every workspace, so the root package has
its own `fmt:root` / `lint:root` / `typecheck:root` / `check:root` / `fix:root` scripts, declared in
`turbo.json` as `//#…` tasks and included by the aggregate commands (`bun fmt` = `turbo run fmt fmt:root`).

Root extras: `check:ci` (GitHub annotations), `deps:*` (syncpack), `visualise-hierarchy`
(`turbo devtools`), `boundaries`, `loc` (scc), `kill` (`kill-port 3000 3004`), `shadcn`,
`screenshots`, `screenshots:update`, `assets:generate`, `docs:generate` (regenerates
`EXAMPLES.md`, `THEMES.md`, `TEST-CASES.md` and `diagrams/` from `packages/core/scripts`;
`TEST-CASES.md` expects a checkout of `eslint-community/regexpp` next to this repository).

Concurrency: Vitest `maxWorkers` 50 % locally / 100 % on CI; Playwright workers 50 % / 2,
retries 0 / 2; screenshot runs use one worker for determinism.
