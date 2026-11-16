import { expect, test } from '@playwright/test';
import { expectNoA11yViolations } from '@regex-to-mermaid/playwright-config';

const editor = '.monaco-editor';

test.describe('visualizer', () => {
  test('renders the default regex as a diagram', async ({ page }) => {
    await page.goto('./');
    await expect(page).toHaveTitle(/Regex to Mermaid Visualizer/u);
    await expect(page.locator(editor).first()).toBeVisible();
    await expect(page.getByTestId('mermaid-diagram').locator('svg')).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      /\/regex-to-mermaid\/$/u,
    );
    await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
  });

  test('editing the pattern updates the diagram and the share link', async ({ page }) => {
    await page.goto('./');
    const input = page.getByRole('textbox', { name: 'Regular expression' });
    await expect(page.locator(editor).first()).toBeVisible();
    await input.focus();
    await page.keyboard.press('ControlOrMeta+A');
    await page.keyboard.type('cat|dog');
    await expect(page).toHaveURL(/\/vis\/auto\/default\/LR\/[\w-]+\/$/u);
    await expect(page.getByTestId('mermaid-diagram')).toContainText('cat');

    // The share link restores the same pattern in a fresh context.
    const url = page.url();
    await page.evaluate(() => localStorage.clear());
    await page.goto(url);
    await expect(page.getByTestId('mermaid-diagram')).toContainText('dog');
  });

  test('loads an example page with its own metadata', async ({ page }) => {
    const response = await page.goto('./examples/date-iso/');
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/ISO date format/u);
    await expect(page.getByTestId('mermaid-diagram')).toContainText('year');
  });
});

test.describe('pages', () => {
  for (const [path, heading] of [
    ['examples/', 'Regex Examples'],
    ['about/', 'About Regex to Mermaid'],
    ['cli-usage/', 'CLI Tool'],
    ['typescript-library/', 'TypeScript Library'],
  ] as const) {
    test(`${path} is served as a static page without a11y violations`, async ({ page }) => {
      const response = await page.goto(`./${path}`);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1, name: heading })).toBeVisible();
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.+/u);
      await expectNoA11yViolations(page);
    });
  }

  test('navigates between pages from the header', async ({ page, isMobile }) => {
    test.skip(isMobile, 'The header navigation is desktop-only (md and up).');
    await page.goto('./about/');
    await page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'Examples' })
      .click();
    await expect(page).toHaveURL(/\/examples\/$/u);
    await expect(page).toHaveTitle(/Regex Examples/u);
  });

  test('unknown pages render the 404 page', async ({ page }) => {
    await page.goto('./does-not-exist/');
    await expect(page.getByTestId('not-found')).toBeVisible();
  });

  test('theme toggle persists', async ({ page }) => {
    await page.goto('./about/');
    await page.getByRole('button', { name: 'Dark' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  });

  test('ships a sitemap, robots.txt and Open Graph image', async ({ request, baseURL }) => {
    const base = (baseURL ?? '').replace(/\/?$/u, '/');
    const sitemap = await request.get(`${base}sitemap.xml`);
    expect(sitemap.ok()).toBe(true);
    expect(await sitemap.text()).toContain('/examples/email-simple/');
    expect((await request.get(`${base}robots.txt`)).ok()).toBe(true);
    const og = await request.get(`${base}og-image.png`);
    expect(og.headers()['content-type']).toContain('image/png');
  });
});
