# Screenshots

Baselines live in `apps/<app>/screenshots/`: web pages as
`<page>--<state>--<theme>--<viewport>.png` (light/dark × desktop 1440×900 / mobile 390×844) and CLI
output rendered by [freeze](https://github.com/charmbracelet/freeze).

- `bun screenshots` — build the container image (`Dockerfile.screenshots` = Playwright image +
  Bun + freeze) with Docker or Podman (first one installed; force with
  `CONTAINER_RUNTIME=podman`), run every app's `screenshots` task and compare with baselines.
- `bun screenshots --filter web --grep home` — one app / one spec.
- `bun screenshots:update` — rewrite baselines.
- CI runs the comparison inside the same Playwright image; diffs are uploaded as artifacts.
- The `Screenshots` workflow (manual) regenerates baselines in CI and commits them — use it
  instead of committing PNGs rendered outside the container.
