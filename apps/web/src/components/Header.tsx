import { ThemeToggle } from '@regex-to-mermaid/shared-features/theme';
import { Link } from '@tanstack/react-router';
import { cn } from 'cn';

import { NPM_URL, REPO_URL, SITE_NAME, SITE_TAGLINE } from '../lib/site.ts';

const NAV = [
  { to: '/', label: 'Online Regex Visualizer' },
  { to: '/cli-usage/', label: 'CLI Usage' },
  { to: '/typescript-library/', label: 'TypeScript Library' },
  { to: '/examples/', label: 'Examples' },
  { to: '/about/', label: 'About' },
] as const;

export function Header() {
  return (
    <header className="border-b border-border bg-card">
      <div className="container mx-auto flex items-center justify-between gap-4 px-4 py-2">
        <div className="flex min-w-0 flex-1 items-center gap-2 lg:gap-6">
          <Link to="/" className="flex min-w-0 items-center gap-2 lg:gap-4">
            <img
              src={`${import.meta.env.BASE_URL}icons/icon.svg`}
              height={48}
              width={48}
              alt=""
              className="size-8 shrink-0 select-none lg:size-12"
            />
            <div className="min-w-0">
              <p className="truncate text-lg font-bold text-foreground lg:text-2xl">{SITE_NAME}</p>
              <p className="hidden text-xs text-muted-foreground md:text-sm 2xl:block">
                {SITE_TAGLINE}
              </p>
            </div>
          </Link>
          <nav aria-label="Primary" className="hidden min-w-0 flex-1 gap-3 md:flex xl:gap-5">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === '/' }}
                className={cn(
                  'text-sm whitespace-nowrap text-muted-foreground transition-colors hover:text-primary data-[status=active]:font-medium data-[status=active]:text-foreground',
                  item.to === '/' && 'hidden 2xl:inline-block',
                )}
                activeProps={{ 'aria-current': 'page' }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex shrink-0 items-center gap-2 md:gap-3">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub repository"
            title="View on GitHub"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="size-6 md:size-8"
            >
              <path
                fill="currentColor"
                d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5c.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34c-.46-1.16-1.11-1.47-1.11-1.47c-.91-.62.07-.6.07-.6c1 .07 1.53 1.03 1.53 1.03c.87 1.52 2.34 1.07 2.91.83c.09-.65.35-1.09.63-1.34c-2.22-.25-4.55-1.11-4.55-4.92c0-1.11.38-2 1.03-2.71c-.1-.25-.45-1.29.1-2.64c0 0 .84-.27 2.75 1.02c.79-.22 1.65-.33 2.5-.33s1.71.11 2.5.33c1.91-1.29 2.75-1.02 2.75-1.02c.55 1.35.2 2.39.1 2.64c.65.71 1.03 1.6 1.03 2.71c0 3.82-2.34 4.66-4.57 4.91c.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2"
              />
            </svg>
          </a>
          <a
            href={NPM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="npm package"
            title="View on npm"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 128 128"
              aria-hidden="true"
              className="size-6 md:size-8"
            >
              <path
                fill="#cb3837"
                d="M0 7.062C0 3.225 3.225 0 7.062 0h113.88c3.838 0 7.063 3.225 7.063 7.062v113.88c0 3.838-3.225 7.063-7.063 7.063H7.062c-3.837 0-7.062-3.225-7.062-7.063zm23.69 97.518h40.395l.05-58.532h19.494l-.05 58.581h19.543l.05-78.075l-78.075-.1l-.1 78.126z"
              />
              <path
                fill="#fff"
                d="M25.105 65.52V26.512H40.96c8.72 0 26.274.034 39.008.075l23.153.075v77.866H83.645v-58.54H64.057v58.54H25.105z"
              />
            </svg>
          </a>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
