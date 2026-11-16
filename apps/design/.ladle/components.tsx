import './styles.css';
import type { ReactNode } from 'react';

/**
 * Ladle's theme addon sets `data-theme` on <html>, which is exactly what the
 * shared Tailwind dark variant reads, so no extra sync is required here.
 * (Typed structurally rather than via `GlobalProvider` from '@ladle/react':
 * that type drags Ladle's own .tsx sources into the program, which fail under
 * TypeScript 7's stricter checking.)
 */
export const Provider = ({ children }: { children: ReactNode }) => (
  <div className="min-h-screen bg-background p-6 text-foreground">{children}</div>
);
