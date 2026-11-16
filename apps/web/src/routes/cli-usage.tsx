import { createFileRoute } from '@tanstack/react-router';

import { CodeBlock } from '../components/CodeBlock.tsx';
import { Prose } from '../components/Prose.tsx';
import { ScrollRegion } from '../components/ScrollRegion.tsx';
import { pageHead, pageMeta } from '../lib/site.ts';

export const Route = createFileRoute('/cli-usage')({
  component: CliUsagePage,
  head: () => pageHead(pageMeta('/cli-usage')),
});

function CliUsagePage() {
  return (
    <Prose>
      <h1 className="mb-6 text-4xl font-bold">CLI Tool</h1>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Installation</h2>
        <p className="mb-4">Install the CLI tool globally using your preferred package manager:</p>
        <div className="space-y-2">
          <CodeBlock>bun install -g regex-to-mermaid</CodeBlock>
          <CodeBlock>pnpm install -g regex-to-mermaid</CodeBlock>
          <CodeBlock>npm install -g regex-to-mermaid</CodeBlock>
          <CodeBlock>yarn global add regex-to-mermaid</CodeBlock>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Basic Usage</h2>
        <p className="mb-4">Convert a regex pattern to a Mermaid diagram:</p>
        <div className="mb-4">
          <CodeBlock>regex-to-mermaid 'foo|bar'</CodeBlock>
        </div>
        <p className="mb-4">With all options:</p>
        <CodeBlock>{`regex-to-mermaid 'foo|bar' \\
  --theme default \\
  --direction LR \\
  --flavor auto \\
  --output diagram.mmd`}</CodeBlock>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Options</h2>
        <ScrollRegion label="CLI options">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="p-2 text-left">Short</th>
                <th className="p-2 text-left">Long</th>
                <th className="p-2 text-left">Description</th>
                <th className="p-2 text-left">Default</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2">
                  <code>-d</code>
                </td>
                <td className="p-2">
                  <code>--direction</code>
                </td>
                <td className="p-2">Diagram direction: LR (left-right) or TD (top-down)</td>
                <td className="p-2">
                  <code>LR</code>
                </td>
              </tr>
              <tr className="border-b">
                <td className="p-2">
                  <code>-f</code>
                </td>
                <td className="p-2">
                  <code>--flavor</code>
                </td>
                <td className="p-2">
                  Regex flavor: regexp (ECMAScript), or auto (detect automatically)
                </td>
                <td className="p-2">
                  <code>auto</code>
                </td>
              </tr>
              <tr className="border-b">
                <td className="p-2">
                  <code>-t</code>
                </td>
                <td className="p-2">
                  <code>--theme</code>
                </td>
                <td className="p-2">Mermaid theme: default, neutral, dark, forest, or none</td>
                <td className="p-2">
                  <code>default</code>
                </td>
              </tr>
              <tr className="border-b">
                <td className="p-2">
                  <code>-o</code>
                </td>
                <td className="p-2">
                  <code>--output</code>
                </td>
                <td className="p-2">Output file (if not specified, outputs to stdout)</td>
                <td className="p-2">stdout</td>
              </tr>
            </tbody>
          </table>
        </ScrollRegion>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Image Generation</h2>
        <p className="mb-4">
          Pipe the output to{' '}
          <a
            href="https://www.npmjs.com/package/@mermaid-js/mermaid-cli"
            target="_blank"
            rel="noopener noreferrer"
          >
            @mermaid-js/mermaid-cli
          </a>{' '}
          to generate an SVG or PNG image:
        </p>
        <CodeBlock>{`regex-to-mermaid 'foo|bar' | \\
  npx @mermaid-js/mermaid-cli \\
    --input - \\
    --output diagram.png`}</CodeBlock>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Generate a mermaid.live Link</h2>
        <p className="mb-4">
          Generate a shareable link to view and edit the diagram in the{' '}
          <a href="https://mermaid.live/" target="_blank" rel="noopener noreferrer">
            Mermaid Live Editor
          </a>
          :
        </p>
        <CodeBlock>{`regex-to-mermaid 'foo|bar' | \\
  jq -Rscj '{code: .}' | \\
  gzip -n -c -9 | \\
  base64 -w0 | \\
  tr '/+' '_-' | \\
  awk '{printf "https://mermaid.live/edit#pako:%s\\n", $0}'`}</CodeBlock>
        <ul className="mt-4 list-inside list-disc space-y-2 text-sm">
          <li>
            <code>jq -Rscj &apos;{'{code: .}'}&apos;</code> creates a minimal JSON state object
          </li>
          <li>
            <code>gzip -n -c -9</code> compresses with maximum compression
          </li>
          <li>
            <code>base64 -w0</code> encodes in base64 without line wrapping
          </li>
          <li>
            <code>tr &apos;/+&apos; &apos;_-&apos;</code> makes the base64 URL-safe
          </li>
          <li>
            <code>awk</code> constructs the final URL
          </li>
        </ul>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">More Information</h2>
        <p>
          For more details, visit the{' '}
          <a
            href="https://github.com/tayles/regex-to-mermaid"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub repository
          </a>
          .
        </p>
      </section>
    </Prose>
  );
}
