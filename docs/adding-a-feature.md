# Adding a feature

- **Library behaviour** (parsing, rendering, themes): change `packages/core`, add tests next to
  the code, then `bun docs:generate` if diagram output changed. Expose new public API from
  `apps/cli/src/index.ts`.
- **CLI options**: `apps/cli/src/cli-utils.ts` + `cli-utils.test.ts` + `e2e/cli.spec.ts`; update
  the README options table and the web app's CLI page (`apps/web/src/routes/cli-usage.tsx`).
- **Reusable UI behaviour**: create `packages/shared-features/src/<feature>/` with `index.ts`, add
  an `exports` entry (`./<feature>`) in its `package.json`, and ship `X.tsx` + `X.test.tsx` +
  `X.stories.tsx` per component.
- **Web pages**: add a file route in `apps/web/src/routes`, its metadata in
  `apps/web/src/lib/site.ts` (`STATIC_PAGES`), e2e coverage in `apps/web/e2e/*.spec.ts` and a
  screenshot entry in `apps/web/e2e/site.shot.ts`.
- Finish with `bun fix && bun check && bun run test`.
