# Architecture

```shell
apps/        cli · web · design
packages/    core · base-ui · shared-features · assets
tooling/     tsconfig · vite-config · playwright-config
scripts/     repo scripts (Bun), each with Vitest tests
docs/        this folder
diagrams/    example regexes + generated diagrams used by EXAMPLES.md / THEMES.md
```

| Workspace                  | npm name                            | What it is                                                              |
| -------------------------- | ----------------------------------- | ----------------------------------------------------------------------- |
| `packages/core`            | `@regex-to-mermaid/core` (private)  | The library: regexpp AST → diagram data → Mermaid text, themes          |
| `apps/cli`                 | `regex-to-mermaid` (**published**)  | CLI (`commander`) + public library entry; bunup bundles `core`          |
| `apps/web`                 | `@regex-to-mermaid/web` (private)   | Online visualizer, Vite + TanStack Router PWA on GitHub Pages           |
| `apps/design`              | `@regex-to-mermaid/design`          | Ladle playground for `base-ui` and `shared-features`                    |
| `packages/base-ui`         | `@regex-to-mermaid/base-ui`         | shadcn/ui components on Base UI + the Tailwind v4 theme                 |
| `packages/shared-features` | `@regex-to-mermaid/shared-features` | Theme store/toggle, motion, analytics                                   |
| `packages/assets`          | `@regex-to-mermaid/assets`          | `logo.svg` → PWA icons and the Open Graph image (`bun assets:generate`) |

## Dependency rules (`turbo boundaries`)

| Tag                         | May depend on               |
| --------------------------- | --------------------------- |
| `tooling`                   | tooling                     |
| `lib` (core)                | tooling, lib                |
| `ui` (base-ui)              | tooling                     |
| `feature` (shared-features) | tooling, lib, ui            |
| `assets`                    | tooling                     |
| `app` (every app)           | anything except another app |

Tags live in each package's `turbo.json`; rules in the root `turbo.json`.

## Data flow

- `core` parses a pattern with `@eslint-community/regexpp`, turns the AST into nodes, edges and
  groups (`parser.ts`), renders Mermaid flowchart text (`renderer.ts`) and adds theme styles
  (`theme.ts`). `regexToMermaid()` (`lib.ts`) is the public entry point.
- `apps/cli` re-exports the public API (`src/index.ts`) and adds the CLI (`src/cli-utils.ts`).
- `apps/web` calls `regexToMermaid()` in the browser and renders the result with Mermaid. Editor
  state lives in a zustand store (`src/store/editor-store.ts`), persisted to localStorage and
  mirrored into a share URL.
- `packages/core/scripts` generate the repository docs (`EXAMPLES.md`, `THEMES.md`,
  `TEST-CASES.md`) from `diagrams/*.regex` (`bun docs:generate`).

## Build strategy

Internal packages export TypeScript source; Vite and bunup consume it directly, so there is no
`^build` chain for development. Only `apps/cli` compiles a distributable: bunup bundles `core`
into `dist/` and emits `index.d.ts` (`core` uses `isolatedDeclarations` so its exported types are
explicit). `apps/web` builds a static site.

## TypeScript

TS 7 everywhere with maximum strictness (`tooling/tsconfig/base.json`).

## Why some choices look unusual

- **Ladle on Vite 6**: Ladle 5.1 bundles Vite 6; `apps/design` pins it via the `ladle` named catalog.
- **`@ladle/react` patch**: its type entry re-exported `.tsx` sources that fail under TS 7.
- **commander 14**: commander 15 requires Node 22.12+; the CLI keeps supporting Node 20.
- **Trimmed Monaco entry** (`apps/web/src/lib/monaco-editor-core.ts`): the editor core without the
  TypeScript/CSS/HTML/JSON language services, whose workers would add ~9 MB to the site.
- **`no-unnecessary-condition` is off for `packages/core/src/parser.ts`**: the parser keeps
  defensive checks around regexpp's AST that the types say are unreachable; they were kept when
  the library moved from Biome to oxlint rather than changing parsing behaviour.
- **Isolated installs**: Bun's default linker means packages must declare everything they import.
