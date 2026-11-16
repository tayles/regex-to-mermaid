import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@regex-to-mermaid/base-ui/components/card';
import { createFileRoute, Link } from '@tanstack/react-router';

import { CodeBlock } from '../components/CodeBlock.tsx';
import { Prose } from '../components/Prose.tsx';
import { type CategoryKey, REGEX_EXAMPLES } from '../lib/example-patterns.ts';
import { pageHead, pageMeta } from '../lib/site.ts';

export const Route = createFileRoute('/examples/')({
  component: ExamplesPage,
  head: () => pageHead(pageMeta('/examples')),
});

function ExamplesPage() {
  return (
    <Prose wide>
      <h1 className="mb-6 text-4xl font-bold">Regex Examples</h1>
      <p className="mb-8 text-muted-foreground">
        Browse and visualize example regular expressions. Click any example to see its Mermaid
        diagram visualization.
      </p>

      <div className="space-y-12">
        {(Object.keys(REGEX_EXAMPLES) as CategoryKey[]).map((categoryKey) => {
          const category = REGEX_EXAMPLES[categoryKey];
          return (
            <section key={categoryKey}>
              <h2 className="mb-4 text-2xl font-semibold">{category.label}</h2>
              <div className="grid gap-4 md:grid-cols-2">
                {Object.entries(category.patterns).map(([slug, example]) => (
                  <Link
                    key={slug}
                    to="/examples/$slug/"
                    params={{ slug }}
                    className="group no-link-styles"
                  >
                    <Card className="transition-all duration-200 group-focus-visible:ring-2 group-focus-visible:ring-ring hover:scale-[1.02] hover:border-primary hover:shadow-lg active:scale-[0.98]">
                      <CardHeader>
                        <CardTitle className="text-base font-medium transition-colors group-hover:text-primary">
                          {example.description}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CodeBlock language="regexp" showCopyButton={false} wordWrap>
                          {example.pattern}
                        </CodeBlock>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </Prose>
  );
}
