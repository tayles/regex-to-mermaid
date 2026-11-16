# Releases

The `regex-to-mermaid` npm package (`apps/cli`, which bundles `packages/core`) is released by the
**Release** workflow.

1. Run **Release** (`workflow_dispatch`) and pick `bump` (`patch` | `minor` | `major`).
2. `scripts/src/bump-version.ts` bumps `apps/cli/package.json` and `packages/core/package.json`
   together (the library embeds its version in every diagram).
3. The workflow commits `chore(release): vX.Y.Z` to `main` (needs the `RELEASE_TOKEN` secret: a
   token allowed to push to `main`) and pushes the tag `vX.Y.Z`.
4. The release job checks, tests and builds the package, packs it with `bun pm pack` (which
   resolves `catalog:` and `workspace:` versions), publishes with npm trusted publishing (OIDC,
   provenance automatic; configure the workflow on npmjs.com) and creates a GitHub Release with
   generated notes and the tarball attached.

Pushing a `vX.Y.Z` tag manually runs only the build + publish job (the tag must match the version
in `apps/cli/package.json`).

To inspect a package locally without publishing: `cd apps/cli && bun run prepack && bun pm pack`.
