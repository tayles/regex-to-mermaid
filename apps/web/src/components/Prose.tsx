import { cn } from 'cn';
import type { ReactNode } from 'react';

/** Layout for the documentation-style pages (about, CLI, library, examples). */
export function Prose({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className={cn('prose-page container mx-auto px-4 py-8', wide ? 'max-w-6xl' : 'max-w-4xl')}>
      {children}
    </div>
  );
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
