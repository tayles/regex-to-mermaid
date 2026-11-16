import { AxeBuilder } from '@axe-core/playwright';
import { expect, type Page } from '@playwright/test';

export interface A11yOptions {
  /** axe rule ids to disable for this check (document why at the call site). */
  disableRules?: string[];
  /** CSS selector to scope the scan. */
  include?: string;
}

/** Fails the test when axe finds any WCAG 2.x A/AA violation on the current page. */
export async function expectNoA11yViolations(page: Page, options: A11yOptions = {}): Promise<void> {
  // Let entrance animations finish so contrast is measured on the final frame.
  await page.evaluate(() =>
    Promise.all(document.getAnimations().map((a) => a.finished.catch(() => undefined))),
  );
  let builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']);
  if (options.disableRules?.length) {
    builder = builder.disableRules(options.disableRules);
  }
  if (options.include) {
    builder = builder.include(options.include);
  }
  const results = await builder.analyze();
  const summary = results.violations.map((violation) => {
    const targets = violation.nodes.map((node) => node.target.join(' ')).join(' | ');
    return `${violation.id}: ${violation.help} → ${targets}`;
  });
  expect(summary, 'axe violations').toEqual([]);
}
