/** @type {import('@ladle/react').UserConfig} */
export default {
  stories: ['../../packages/*/src/**/*.stories.tsx', 'src/**/*.stories.tsx'],
  viteConfig: 'vite.config.ts',
  port: 3004,
  defaultStory: 'design-system--welcome',
  addons: {
    // Ladle types this as its `ThemeState` string enum, which plain JS config can't reference.
    // oxlint-disable-next-line typescript/no-unsafe-enum-assignment
    theme: { enabled: true, defaultState: 'light' },
    a11y: { enabled: true },
    rtl: { enabled: true, defaultState: false },
    width: { enabled: true, options: { mobile: 390, tablet: 768, desktop: 1440 }, defaultState: 0 },
    msw: { enabled: false },
    source: { enabled: true },
  },
  storyOrder: ['design-system--welcome', 'design-system--*', 'base-ui--*', 'features--*', '*'],
};
