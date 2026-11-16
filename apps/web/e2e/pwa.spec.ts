import { expect, test } from '@playwright/test';

test.describe('pwa', () => {
  test('serves a complete web manifest', async ({ page, request }) => {
    await page.goto('./');
    const href = await page.locator('link[rel="manifest"]').getAttribute('href');
    expect(href).toBeTruthy();
    const manifest = (await (await request.get(new URL(href ?? '', page.url()).href)).json()) as {
      name: string;
      scope: string;
      icons: { purpose?: string; sizes: string }[];
    };
    expect(manifest.name).toBe('Regex to Mermaid Visualizer');
    expect(manifest.scope).toMatch(/\/regex-to-mermaid\/$/u);
    expect(manifest.icons.some((i) => i.purpose === 'maskable')).toBe(true);
    expect(manifest.icons.some((i) => i.sizes === '512x512')).toBe(true);
  });

  test('ships a service worker', async ({ request, baseURL }) => {
    const sw = await request.get(`${(baseURL ?? '').replace(/\/?$/u, '/')}sw.js`);
    expect(sw.ok()).toBe(true);
    expect(await sw.text()).toContain('precache');
  });
});
