import { defineBaseConfig } from '@regex-to-mermaid/playwright-config';

const PORT = 3000;
const base = (process.env['BASE_PATH'] ?? '/regex-to-mermaid/').replace(/\/?$/u, '/');

export default defineBaseConfig({
  port: PORT,
  command: 'bun run preview',
  overrides: {
    // The production build registers a service worker; its "offline ready" toast would
    // otherwise appear in screenshots at a random moment.
    use: { baseURL: `http://localhost:${PORT}${base}`, serviceWorkers: 'block' },
  },
});
