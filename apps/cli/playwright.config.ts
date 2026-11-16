import { defineBaseConfig } from '@regex-to-mermaid/playwright-config';

/** No browser: the specs spawn `dist/cli.js` and assert on stdout/stderr/exit codes. */
export default defineBaseConfig({
  port: 0,
  command: '',
  noServer: true,
  replaceProjects: true,
  projects: [{ name: 'cli', testIgnore: /.*\.shot\.ts/ }],
});
