# AGENTS.md

Instructions for AI agents (and humans) working in this repository. `apps/web/AGENTS.md` adds
rules for the web app.

## What this is

A Bun + Turborepo monorepo for **regex-to-mermaid**, which turns regular expressions into Mermaid
flowcharts. Apps: `cli` (the `regex-to-mermaid` npm package: library + CLI, bundled with bunup),
`web` (the online visualizer: Vite + TanStack Router PWA → GitHub Pages), `design` (Ladle, local
only). Packages: `core` (the library: parser, renderer, themes), `base-ui` (shadcn on Base UI,
**only** shadcn components), `shared-features` (one folder per feature: theme, motion, analytics),
`assets` (logo → icons + Open Graph image). Shared presets live in `tooling/*`. Details:
[docs/architecture.md](docs/architecture.md).

## Non-negotiables

- **Always run `bun fix` before any commit**, then `bun check` (must be clean: zero warnings from
  oxfmt, oxlint, TypeScript, syncpack and `turbo boundaries`).
- Library behaviour lives in `packages/core`; `apps/cli` only adds the CLI and re-exports the
  public API. Keep `packages/core/package.json` and `apps/cli/package.json` on the same version
  (`scripts/src/bump-version.ts` does this; a CLI test enforces it).
- The public API of the npm package is `apps/cli/src/index.ts`. Changing it is a semver decision.
- Diagram output changes need regenerated docs: `bun docs:generate` (rewrites `EXAMPLES.md`,
  `THEMES.md`, `TEST-CASES.md` and `diagrams/`; needs `mmdc` from `@mermaid-js/mermaid-cli`).
- Every React component in `packages/*` ships with a colocated `X.test.tsx` and `X.stories.tsx`.
  Hooks/stores/utils ship `*.test.ts`.
- Only shadcn components go in `packages/base-ui`; add them with `bun shadcn <name>`.
  Reusable behaviour belongs in `packages/shared-features/src/<feature>/`.
- Internal packages export TypeScript source (`exports` → `./src/...`); only `apps/cli` builds a
  publishable bundle.
- Shared dependency versions live in the root `catalog`; use `"catalog:"` in workspaces.
  Root-only tooling (turbo, lefthook, …) is pinned in the root `package.json`.
- Dark mode is the `data-theme` attribute (`light`|`dark`), never a `.dark` class.
- Screenshot baselines are produced only in the container/CI (`bun screenshots:update` or the
  `Screenshots` workflow). Do not commit baselines rendered on macOS/Windows.
- Nothing deploys or publishes from a laptop: GitHub Pages and npm are driven by the `Main` and
  `Release` workflows.

## Commands

| Task               | Command                                                                                          |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| Dev server(s)      | `bun dev` (all) · `bun dev:web` · `bun dev:cli` · `bun dev:design`                               |
| Production preview | `bun prod:web` · `bun prod:cli`                                                                  |
| Build / test       | `bun run build`, `bun run test`, `bun e2e`, `bun build:<app>`, `bun test:<app>`, `bun e2e:<app>` |
| Library            | `bun test:core` · `bun docs:generate`                                                            |
| Quality            | `bun fix` (format + lint fixes + deps) · `bun check` · `bun check:ci`                            |
| Coverage           | `bun test:coverage` (merged HTML report) · `bun test:ci` (lcov)                                  |
| Dependencies       | `bun deps:lint` · `bun deps:fix` · `bun deps:update`                                             |
| Graph              | `bun visualise-hierarchy` · `bun boundaries`                                                     |
| Screenshots        | `bun screenshots [--filter web] [--grep home]` · `bun screenshots:update`                        |
| Misc               | `bun kill` (free ports 3000, 3004) · `bun loc` · `bun analyze:<app>` · `bun shadcn <component>`  |

Ports: web 3000 · design 3004.

> `test` and `build` are Bun built-ins (`bun test` runs Bun's own test runner, `bun build` is Bun's
> bundler), so always use **`bun run test`** / **`bun run build`** for the repo scripts. Other
> script names (`bun dev`, `bun check`, `bun fix`, `bun e2e`, …) are safe to call directly.

## Conventions

- Commits: Conventional Commits (`feat`, `fix`, `chore`, `docs`, `refactor`, `test`,
  `ci`, `build`, `perf`, `revert`, `style`); scopes are free-form kebab-case.
- Branches: `<type>/<username>@<ticket>-<summary>` (e.g. `feat/tayles@add-notification-feature`).
- PR titles: `<type>(<scope>): <summary>` (checked in CI).
- Env vars: per-app `.env.example` is the contract; Vite apps read `VITE_*`. Turbo runs in strict
  env mode, so new variables must be listed in `turbo.json`.
- Tests: Vitest + Testing Library (jsdom for React, node elsewhere); prefer `getByRole`; mocks need
  explicit type parameters (`vi.fn<() => void>()`); no snapshot tests.
- Stories: one story per component showing every variant, grouped in labelled sections. The
  default export's `title` is the group (`'Base UI'`, `'Features'`, `'Design'`) and the single
  `Story` export is named after the component (`export const Dialog: Story = …`), so the Ladle
  tree stays flat (`base-ui--dialog`). Keep stories self-contained and visually complete.

## Where to look

- [docs/getting-started.md](docs/getting-started.md) · [docs/scripts.md](docs/scripts.md)
- [docs/testing.md](docs/testing.md) · [docs/screenshots.md](docs/screenshots.md)
- [docs/deployment.md](docs/deployment.md) · [docs/releases.md](docs/releases.md)
- [docs/analytics.md](docs/analytics.md) · [docs/conventions.md](docs/conventions.md)
- [docs/adding-a-feature.md](docs/adding-a-feature.md) · [docs/adding-a-component.md](docs/adding-a-component.md)

<!-- BEGIN:turborepo-agent-rules -->

# This is NOT the Turborepo you know

Turborepo configuration, task behavior, and CLI commands can vary between installed versions and may differ from your training data. Resolve the `turbo` package from this file's directory or relevant workspace; in monorepos, it may not be visible from the repository root. For example, run `node -p "require.resolve('turbo/package.json')"` from a workspace that depends on `turbo`.

Read `docs/README.md` inside that installed package first, then read the relevant pages from its `docs/` directory before changing Turborepo configuration or commands. Heed deprecation notices. These bundled docs match the installed package version and are available without network access.

This block is written and re-added by `turbo` before repository-scoped commands when an AI agent is detected. In the Turborepo source repository, its template is defined in `crates/turborepo-cli/src/cli/agent_guidance.rs`. Removing the managed block while updates are enabled means a later qualifying invocation will add it again. Set `"agentGuidance": false` in the root `turbo.json` or `turbo.jsonc` to opt out; this does not remove an existing block. Keep the block committed with your work to avoid an uncommitted change on the next agent invocation.
<!-- END:turborepo-agent-rules -->
