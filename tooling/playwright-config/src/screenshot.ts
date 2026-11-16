import { expect, type Page } from '@playwright/test';

import { DESKTOP_VIEWPORT, MOBILE_VIEWPORT } from './config.ts';

export type Theme = 'light' | 'dark';
export type Viewport = 'desktop' | 'mobile';

export interface ShootOptions {
  /** Page identifier, e.g. `home`, `notes`. */
  page: string;
  /** State identifier, e.g. `default`, `empty`, `dialog-open`. Default `default`. */
  state?: string;
  /** Subset of the matrix. Default: both themes × both viewports. */
  themes?: Theme[];
  viewports?: Viewport[];
  /** Full page capture (marketing pages) vs viewport only (app shells). */
  fullPage?: boolean;
  /** Called after each viewport/theme switch, before the capture (e.g. wait for data). */
  settle?: (page: Page) => Promise<void>;
}

const VIEWPORTS: Record<Viewport, { width: number; height: number }> = {
  desktop: DESKTOP_VIEWPORT,
  mobile: MOBILE_VIEWPORT,
};

/** Baseline file name: `<page>--<state>--<theme>--<viewport>.png`. */
export function screenshotName(
  page: string,
  state: string,
  theme: Theme,
  viewport: Viewport,
): string {
  return `${page}--${state}--${theme}--${viewport}.png`;
}

/**
 * Captures the full light/dark × desktop/mobile matrix for one page state.
 * The theme store defaults to `system`, so emulating `prefers-color-scheme` is
 * enough to switch themes without touching storage.
 */
export async function shoot(page: Page, options: ShootOptions): Promise<void> {
  const {
    page: pageId,
    state = 'default',
    themes = ['light', 'dark'],
    viewports = ['desktop', 'mobile'],
    fullPage = false,
    settle,
  } = options;

  for (const viewport of viewports) {
    await page.setViewportSize(VIEWPORTS[viewport]);
    for (const theme of themes) {
      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      await page.evaluate(() => document.fonts.ready);
      if (settle) {
        await settle(page);
      }
      await expect(page).toHaveScreenshot(screenshotName(pageId, state, theme, viewport), {
        fullPage,
      });
    }
  }
}
