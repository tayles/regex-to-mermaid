import { expect, test } from '@playwright/test';
import { shoot } from '@regex-to-mermaid/playwright-config';

test.describe('screenshots', () => {
  test('home', async ({ page }) => {
    await page.goto('./examples/date-iso/');
    await expect(page.getByTestId('mermaid-diagram').locator('svg')).toBeVisible();
    await shoot(page, {
      page: 'home',
      settle: async (p) => {
        await expect(p.locator('.monaco-editor').first()).toBeVisible();
        // Monaco's cursor blinks while focused; blur it for a stable capture.
        await p.evaluate(() => {
          if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
          }
        });
        await expect(p.getByTestId('mermaid-diagram').locator('svg')).toBeVisible();
      },
    });
  });

  test('examples', async ({ page }) => {
    await page.goto('./examples/');
    await shoot(page, { page: 'examples' });
  });

  test('about', async ({ page }) => {
    await page.goto('./about/');
    await shoot(page, { page: 'about' });
  });

  test('not found', async ({ page }) => {
    await page.goto('./missing/');
    await expect(page.getByTestId('not-found')).toBeVisible();
    await shoot(page, { page: 'not-found' });
  });
});
