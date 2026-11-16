# Adding a shadcn component

```bash
bun shadcn <name>          # runs `shadcn add` inside packages/base-ui
```

Then add `name.test.tsx` and `name.stories.tsx` next to the generated file and run
`bun fix`. The story file exports one `Story` named after the component under `title: 'Base UI'`,
with a section per variant (see any existing `*.stories.tsx`). Import from `@regex-to-mermaid/base-ui/components/<name>`. Keep `packages/base-ui` for shadcn
components only; wrappers and compositions belong in `packages/shared-features`.

Theme tokens live in `packages/base-ui/src/styles/globals.css` (Tailwind v4 `@theme inline`,
`data-theme` dark variant). New workspace packages that use Tailwind classes must be added to
the `@source` list there.
