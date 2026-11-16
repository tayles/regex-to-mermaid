import { createFileRoute } from '@tanstack/react-router';

import { CodeBlock } from '../components/CodeBlock.tsx';
import { Prose } from '../components/Prose.tsx';
import { pageHead, pageMeta } from '../lib/site.ts';

export const Route = createFileRoute('/typescript-library')({
  component: TypeScriptLibraryPage,
  head: () => pageHead(pageMeta('/typescript-library')),
});

function TypeScriptLibraryPage() {
  return (
    <Prose>
      <h1 className="mb-6 text-4xl font-bold">TypeScript Library</h1>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Installation</h2>
        <p className="mb-4">
          Install the library as a dependency in your project using your preferred package manager:
        </p>
        <div className="space-y-2">
          <CodeBlock>bun add regex-to-mermaid</CodeBlock>
          <CodeBlock>pnpm add regex-to-mermaid</CodeBlock>
          <CodeBlock>npm install regex-to-mermaid</CodeBlock>
          <CodeBlock>yarn add regex-to-mermaid</CodeBlock>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Basic Usage</h2>
        <p className="mb-4">Import and use the library in your TypeScript/JavaScript code:</p>
        <CodeBlock language="typescript">{`import { regexToMermaid } from 'regex-to-mermaid';

const diagram = regexToMermaid('foo|bar');

console.log(diagram);`}</CodeBlock>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">API Reference</h2>
        <div className="mb-4">
          <h3 className="mb-2 text-xl font-semibold">regexToMermaid()</h3>
          <p className="mb-4">
            Converts a regular expression pattern to a Mermaid flowchart diagram.
          </p>
          <CodeBlock language="typescript">{`function regexToMermaid(
  pattern: string | RegExp,
  options?: {
    direction?: 'LR' | 'TD';      // Default: 'LR'
    flavor?: 'regexp' | 'auto';   // Default: 'auto'
    theme?: 'default' | 'neutral' | 'dark' | 'forest' | 'none';  // Default: 'default'
  }
): string;`}</CodeBlock>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <h4 className="mb-2 font-semibold">Parameters</h4>
            <ul className="ml-4 list-inside list-disc space-y-2">
              <li>
                <code>pattern</code> - A regular expression string or RegExp object
              </li>
              <li>
                <code>options</code> - Optional configuration object:
                <ul className="mt-2 ml-6 list-inside list-disc space-y-1">
                  <li>
                    <code>direction</code> - Diagram flow direction: <code>LR</code> (left-to-right)
                    or <code>TD</code> (top-down)
                  </li>
                  <li>
                    <code>flavor</code> - Regex syntax flavor: <code>regexp</code> (ECMAScript) or{' '}
                    <code>auto</code> (automatic detection)
                  </li>
                  <li>
                    <code>theme</code> - Mermaid diagram theme for styling
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-2 font-semibold">Returns</h4>
            <p>
              A string containing the Mermaid diagram syntax that can be rendered by Mermaid.js or
              embedded in Markdown.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Examples</h2>

        <div className="space-y-6">
          <div>
            <h3 className="mb-2 text-lg font-semibold">Basic Pattern</h3>
            <CodeBlock language="typescript">{`const diagram = regexToMermaid('foo|bar');`}</CodeBlock>
          </div>

          <div>
            <h3 className="mb-2 text-lg font-semibold">With RegExp Object</h3>
            <CodeBlock language="typescript">{`const pattern = /^[a-z]+$/i;
const diagram = regexToMermaid(pattern);`}</CodeBlock>
          </div>

          <div>
            <h3 className="mb-2 text-lg font-semibold">With Options</h3>
            <CodeBlock language="typescript">{`const diagram = regexToMermaid('foo|bar', {
  direction: 'TD',
  theme: 'dark',
  flavor: 'regexp'
});`}</CodeBlock>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">More Information</h2>
        <p>
          For more details and examples, visit the{' '}
          <a
            href="https://github.com/tayles/regex-to-mermaid"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub repository
          </a>{' '}
          or check out the{' '}
          <a
            href="https://www.npmjs.com/package/regex-to-mermaid"
            target="_blank"
            rel="noopener noreferrer"
          >
            npm package
          </a>
          .
        </p>
      </section>
    </Prose>
  );
}
