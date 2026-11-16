# Analytics (Posthog)

`packages/shared-features/src/analytics` provides `<AnalyticsProvider>` + `useAnalytics()` with a
shared posthog-js config (error tracking, web vitals, `person_profiles: identified_only`). Without
a key nothing is initialised, so dev/test/screenshot runs never send events.

The visualizer (`apps/web`) does not currently use it, which keeps posthog-js out of its bundle.
To enable it, wrap `App` in `<AnalyticsProvider surface="web" …>`, read the key from a `VITE_*`
variable, and list that variable in `turbo.json` (`build.env`) and `apps/web/.env.example`.
