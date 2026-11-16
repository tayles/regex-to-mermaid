/** Lighthouse CI: audits the production build served under the GitHub Pages base path. */
const base = (process.env.BASE_PATH ?? '/regex-to-mermaid/').replace(/\/?$/, '/');

module.exports = {
  ci: {
    collect: {
      startServerCommand: 'bun run preview',
      startServerReadyPattern: 'Local',
      url: [`http://localhost:3000${base}`, `http://localhost:3000${base}about/`],
      numberOfRuns: 1,
      settings: { preset: 'desktop' },
    },
    assert: {
      assertions: {
        'categories:performance': ['warn', { minScore: 0.8 }],
        'categories:accessibility': ['error', { minScore: 0.95 }],
        'categories:best-practices': ['warn', { minScore: 0.9 }],
        'categories:seo': ['error', { minScore: 0.95 }],
      },
    },
    upload: { target: 'filesystem', outputDir: '.lighthouseci' },
  },
};
