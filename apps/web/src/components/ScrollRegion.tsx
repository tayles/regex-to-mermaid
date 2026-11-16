import { cn } from 'cn';
import type { ReactNode } from 'react';

/**
 * Horizontally scrollable content (wide tables). It must be reachable by keyboard
 * (axe `scrollable-region-focusable`), which jsx-a11y's tabindex rule does not model.
 */
export function ScrollRegion({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- scrollable region
    <section aria-label={label} tabIndex={0} className={cn('overflow-x-auto', className)}>
      {children}
    </section>
  );
}
