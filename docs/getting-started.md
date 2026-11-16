# Getting started

1. Install [Bun](https://bun.sh) 1.4+ (`.bun-version`), Docker or Podman (screenshots) and
   optionally [`scc`](https://github.com/boyter/scc) for `bun loc` and
   [`@mermaid-js/mermaid-cli`](https://www.npmjs.com/package/@mermaid-js/mermaid-cli) (`mmdc`) for
   `bun docs:generate`.
2. `bun install` — also installs lefthook git hooks.
3. `bun dev:web` starts the visualizer on http://localhost:3000/regex-to-mermaid/;
   `bun dev:cli` rebuilds the CLI on change; `bun dev` runs everything.
4. Try the CLI from source: `bun run build:cli && node apps/cli/dist/cli.js 'foo|bar'`.
5. `bun check` and `bun run test` before you commit; `bun fix` repairs formatting/lint/deps.
   (`test` and `build` are Bun built-ins, so those two always need `bun run`.)
6. Optional: `turbo telemetry disable` and `export DO_NOT_TRACK=1` to opt out of tool telemetry
   locally (CI and the screenshot image already do).

## Editor

VS Code settings and recommended extensions are committed (`.vscode/`). oxc formats and fixes on
save. `.claude/launch.json` lets Claude Code preview the apps.
