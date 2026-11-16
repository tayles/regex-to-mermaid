# Conventions

- **Commits**: Conventional Commits, enforced by commitlint (lefthook `commit-msg`).
- **Branches**: `<type>/<username>@<ticket>-<summary>`.
- **PR titles**: `<type>(<scope>): <summary>` (checked by `pr.yml`).
- **Pre-commit**: lefthook runs oxfmt + oxlint `--fix` on staged files. Agents run the full
  `bun fix` instead.
- **Formatting**: oxfmt (`singleQuote`, `trailingComma: all`, sorted imports, sorted
  package.json, sorted Tailwind classes). Generated docs (`EXAMPLES.md`, `THEMES.md`,
  `TEST-CASES.md`, `diagrams/`) are excluded.
- **Lint**: oxlint, type-aware, `correctness`/`suspicious`/`perf` as errors, zero warnings
  (`--deny-warnings`). Generated shadcn components have a relaxed override in `.oxlintrc.json`.
- **TypeScript**: `strict` + `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`,
  `noPropertyAccessFromIndexSignature`, `verbatimModuleSyntax`, `erasableSyntaxOnly`, …
- **Dependencies**: root Bun catalog + syncpack (`bun deps:lint`); `bun deps:update` for
  interactive upgrades.
