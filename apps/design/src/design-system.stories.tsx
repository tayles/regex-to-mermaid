import type { Story, StoryDefault } from '@ladle/react';
import { buttonVariants } from '@regex-to-mermaid/base-ui/components/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@regex-to-mermaid/base-ui/components/card';
import { Kbd } from '@regex-to-mermaid/base-ui/components/kbd';
import { Separator } from '@regex-to-mermaid/base-ui/components/separator';
import {
  BlocksIcon,
  BookOpenIcon,
  LayersIcon,
  PaletteIcon,
  SunMoonIcon,
  TestTubesIcon,
} from 'lucide-react';

export default {
  title: 'Design System',
} satisfies StoryDefault;

const GROUPS = [
  {
    icon: BlocksIcon,
    title: 'Base UI',
    description:
      '31 shadcn/ui components built on Base UI primitives. One story per component, every variant in sections.',
    story: 'base-ui--button',
    source: 'packages/base-ui',
  },
  {
    icon: LayersIcon,
    title: 'Features',
    description:
      'Reusable product features (theme, motion) composed from Base UI and shared by the apps.',
    story: 'features--theme-toggle',
    source: 'packages/shared-features',
  },
] as const;

const PRINCIPLES = [
  [
    'Tokens first',
    'Colours, radii and type come from CSS variables in globals.css; components never hard-code them.',
  ],
  [
    'Light and dark',
    'Dark mode is the data-theme attribute. Every component works in both; use the theme addon to flip.',
  ],
  [
    'Accessible by default',
    'Base UI primitives bring keyboard and screen-reader behaviour; e2e runs axe on every page.',
  ],
  ['Tested and documented', 'Each component ships a colocated Vitest test and this Ladle story.'],
] as const;

/** Welcome page: what the design system is, where things live and how to work with it. */
export const Welcome: Story = () => (
  <article className="mx-auto max-w-4xl space-y-10">
    <header className="space-y-4">
      <p className="text-sm font-medium text-muted-foreground">regex-to-mermaid Design System</p>
      <h1 className="text-4xl font-semibold tracking-tight text-balance">
        One set of components for the online visualizer.
      </h1>
      <p className="max-w-2xl text-lg text-pretty text-muted-foreground">
        shadcn/ui on Base UI primitives, themed with Tailwind v4 tokens, documented here in Ladle.
        Browse the tree on the left, or press <Kbd>/</Kbd> to search stories and <Kbd>t</Kbd> to
        toggle the theme.
      </p>
      <div className="flex flex-wrap gap-3">
        <a href="?story=base-ui--button" className={buttonVariants()}>
          Browse components
        </a>
        <a href="?story=design-system--tokens-" className={buttonVariants({ variant: 'outline' })}>
          <PaletteIcon aria-hidden="true" />
          Design tokens
        </a>
      </div>
    </header>

    <section aria-labelledby="groups-title" className="space-y-4">
      <h2 id="groups-title" className="text-xl font-semibold tracking-tight">
        What is in here
      </h2>
      <div className="grid gap-4 md:grid-cols-3">
        {GROUPS.map((group) => (
          <Card key={group.title} className="h-full">
            <CardHeader>
              <group.icon className="mb-2 size-6 text-primary" aria-hidden="true" />
              <CardTitle>{group.title}</CardTitle>
              <CardDescription>{group.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 text-sm">
              <a href={`?story=${group.story}`} className="font-medium hover:underline">
                Open stories →
              </a>
              <code className="text-xs text-muted-foreground">{group.source}</code>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>

    <section aria-labelledby="principles-title" className="space-y-4">
      <h2 id="principles-title" className="text-xl font-semibold tracking-tight">
        Principles
      </h2>
      <dl className="divide-y rounded-lg border">
        {PRINCIPLES.map(([term, detail]) => (
          <div key={term} className="grid gap-1 p-4 sm:grid-cols-3">
            <dt className="font-medium">{term}</dt>
            <dd className="text-muted-foreground sm:col-span-2">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>

    <Separator />

    <section aria-labelledby="usage-title" className="space-y-4">
      <h2 id="usage-title" className="text-xl font-semibold tracking-tight">
        Using a component
      </h2>
      <pre className="overflow-x-auto rounded-lg border bg-muted p-4 font-mono text-sm">
        {`import { Button } from '@regex-to-mermaid/base-ui/components/button';
import { ThemeToggle } from '@regex-to-mermaid/shared-features/theme';

<Button variant="outline" size="sm">Save</Button>`}
      </pre>
      <ul className="grid gap-3 text-sm sm:grid-cols-3">
        <li className="flex items-start gap-2">
          <BookOpenIcon
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <span>
            Add a component with{' '}
            <code className="rounded bg-muted px-1 py-0.5">bun shadcn &lt;name&gt;</code>, then its
            test and story (docs/adding-a-component.md).
          </span>
        </li>
        <li className="flex items-start gap-2">
          <SunMoonIcon
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <span>Theme tokens live in packages/base-ui/src/styles/globals.css.</span>
        </li>
        <li className="flex items-start gap-2">
          <TestTubesIcon
            className="mt-0.5 size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <span>
            Run <code className="rounded bg-muted px-1 py-0.5">bun run test</code> and{' '}
            <code className="rounded bg-muted px-1 py-0.5">bun check</code> before committing.
          </span>
        </li>
      </ul>
    </section>
  </article>
);

const COLORS = [
  'background',
  'foreground',
  'card',
  'popover',
  'primary',
  'secondary',
  'muted',
  'accent',
  'destructive',
  'border',
  'input',
  'ring',
] as const;

/** Static class names: Tailwind only generates classes it can see literally, never `rounded-${r}`. */
const RADII = {
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl',
  '2xl': 'rounded-2xl',
  '3xl': 'rounded-3xl',
} as const;

export const Tokens_: Story = () => (
  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
    {COLORS.map((name) => (
      <li key={name} className="flex items-center gap-3 rounded-lg border p-3">
        <span className="size-10 rounded-md border" style={{ background: `var(--${name})` }} />
        <code className="text-sm">--{name}</code>
      </li>
    ))}
  </ul>
);

export const Radius_: Story = () => (
  <div className="flex flex-wrap gap-4">
    {Object.entries(RADII).map(([name, className]) => (
      <div
        key={name}
        className={`grid size-20 place-items-center border bg-muted text-xs ${className}`}
      >
        {name}
      </div>
    ))}
  </div>
);

export const Typography_: Story = () => (
  <div className="max-w-prose space-y-4">
    <h1 className="text-4xl font-semibold tracking-tight">Heading 1</h1>
    <h2 className="text-3xl font-semibold tracking-tight">Heading 2</h2>
    <h3 className="text-2xl font-semibold tracking-tight">Heading 3</h3>
    <p className="leading-7">
      Body text set in Inter Variable. The quick brown fox jumps over the lazy dog.
    </p>
    <p className="text-sm text-muted-foreground">Muted small text for captions and hints.</p>
    <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm">inline code</code>
  </div>
);
