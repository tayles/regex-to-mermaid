import { createFileRoute } from '@tanstack/react-router';

import { Prose } from '../components/Prose.tsx';
import { ScrollRegion } from '../components/ScrollRegion.tsx';
import { pageHead, pageMeta } from '../lib/site.ts';

export const Route = createFileRoute('/about')({
  component: AboutPage,
  head: () => pageHead(pageMeta('/about')),
});

function AboutPage() {
  return (
    <Prose>
      <h1 className="mb-6 text-4xl font-bold">About Regex to Mermaid</h1>

      <section className="mb-8">
        <p className="mb-4 text-lg">
          A TypeScript library and CLI tool to visualize regular expressions as{' '}
          <a href="https://mermaid.js.org/" target="_blank" rel="noopener noreferrer">
            Mermaid
          </a>{' '}
          flowchart diagrams.
        </p>
        <p>
          Transform complex regex patterns like{' '}
          <code>
            {`^(?<protocol>https?:\\/\\/)?(?<domain>[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,})(?<path>\\/.*)?$`}
          </code>{' '}
          into clear, visual flowcharts that make their structure and logic immediately
          understandable.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Features</h2>
        <ul className="space-y-3">
          <li className="flex gap-3">
            <span className="text-xl">🎓</span>
            <div>
              <strong>Visual Regex Understanding</strong> - Convert complex regex patterns into
              intuitive flowcharts
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">🌐</span>
            <div>
              <strong>Wide Support</strong> - Mermaid diagrams are embeddable in GitHub, GitLab, VS
              Code, Notion, Obsidian, Docusaurus, and more
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">🔗</span>
            <div>
              <strong>Easy Sharing</strong> - Share visual regex diagrams in documentation,
              presentations, or code reviews
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">📦</span>
            <div>
              <strong>CLI & Library</strong> - Use as a command-line tool or integrate into your
              projects
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">🔍</span>
            <div>
              <strong>Comprehensive Support</strong> - Handles capture groups, lookaheads,
              lookbehinds, and more
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">🎨</span>
            <div>
              <strong>Multiple Themes</strong> - Choose from default, neutral, dark, forest, or no
              styling
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">⚡</span>
            <div>
              <strong>Fast & Modern</strong> - Built with TypeScript as an ESM library for optimal
              performance
            </div>
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Why?</h2>
        <p className="mb-4">
          Regular expressions are powerful but often hard to read and understand, especially as they
          grow in complexity. Visualizing regex patterns can make them more accessible, helping
          developers to quickly grasp their structure and logic.
        </p>
        <p className="mb-4">This can be particularly useful for:</p>
        <ul className="ml-4 space-y-3">
          <li className="flex gap-3">
            <span className="text-xl">🎓</span>
            <div>
              <strong>Education</strong> - Helping newcomers understand regex concepts visually
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">📚</span>
            <div>
              <strong>Documentation</strong> - Enhancing technical documentation with clear visual
              representations
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">🤝</span>
            <div>
              <strong>Collaboration</strong> - Facilitating discussions about regex patterns in code
              reviews or team meetings
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-xl">🐛</span>
            <div>
              <strong>Debugging</strong> - Making it easier to spot errors or inefficiencies in
              regex patterns
            </div>
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Supported Flavors</h2>
        <ScrollRegion label="Supported flavors">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b">
                <th className="p-2 text-left">Flavor</th>
                <th className="p-2 text-left">Language/Tool</th>
                <th className="p-2 text-left">Support</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="p-2 font-mono">RegExp (ECMAScript)</td>
                <td className="p-2">JavaScript</td>
                <td className="p-2">✅ Fully supported (ES2025)</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">PCRE2</td>
                <td className="p-2">PHP &gt;= 7.3</td>
                <td className="p-2">🚧 Limited support</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">PCRE</td>
                <td className="p-2">PHP &lt; 7.3, R</td>
                <td className="p-2">🚧 Limited support</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">BRE (POSIX Basic)</td>
                <td className="p-2">sed, grep</td>
                <td className="p-2">🚧 Limited support</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">ERE (POSIX Extended)</td>
                <td className="p-2">egrep</td>
                <td className="p-2">🚧 Limited support</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">Python</td>
                <td className="p-2">Python</td>
                <td className="p-2">🚧 Limited support</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">RE2</td>
                <td className="p-2">Go</td>
                <td className="p-2">🚧 Limited support</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">Rust</td>
                <td className="p-2">Rust</td>
                <td className="p-2">🚧 Limited support</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">Java</td>
                <td className="p-2">Java</td>
                <td className="p-2">🚧 Limited support</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">.NET</td>
                <td className="p-2">.NET / C#</td>
                <td className="p-2">🚧 Limited support</td>
              </tr>
              <tr className="border-b">
                <td className="p-2 font-mono">Ruby</td>
                <td className="p-2">Ruby</td>
                <td className="p-2">🚧 Limited support</td>
              </tr>
            </tbody>
          </table>
        </ScrollRegion>
        <p className="mt-4 text-sm text-muted-foreground">
          Note: Only the RegExp flavor is fully supported at this time. Other flavors are supported
          where there is overlap with the RegExp syntax.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Where Can I Use This?</h2>
        <p className="mb-4">
          <a
            href="https://github.blog/developer-skills/github/include-diagrams-markdown-files-mermaid/"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub supports Mermaid diagrams
          </a>{' '}
          in readme files, pull request comments, and code reviews, making this a handy tool to
          visualize and collaborate on complex regex patterns in your codebase.
        </p>
        <p className="mb-4">
          The{' '}
          <a
            href="https://mermaid.js.org/ecosystem/integrations-community.html"
            target="_blank"
            rel="noopener noreferrer"
          >
            Mermaid docs list many other integrations
          </a>
          , meaning you can share your visualizations where you need them. If something isn&apos;t
          natively supported, you can always generate a PNG or SVG image.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Tech Stack</h2>
        <ul className="ml-4 space-y-2">
          <li>
            <strong>TypeScript</strong> - Type-safe JavaScript
          </li>
          <li>
            <strong>Bun</strong> - Fast JavaScript runtime
          </li>
          <li>
            <strong>Mermaid</strong> - Diagram generation
          </li>
          <li>
            <strong>oxc</strong> (oxlint + oxfmt) - Code formatting & linting
          </li>
          <li>
            <strong>@eslint-community/regexpp</strong> - Modern regex parsing to AST
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">xkcd References</h2>
        <p className="mb-4">Because no regex tool is complete without xkcd references:</p>
        <ul className="ml-4 space-y-2">
          <li>
            <a href="https://xkcd.com/208/" target="_blank" rel="noopener noreferrer">
              Regular Expressions
            </a>
          </li>
          <li>
            <a href="https://xkcd.com/1171/" target="_blank" rel="noopener noreferrer">
              Perl Problems
            </a>
          </li>
          <li>
            <a href="https://xkcd.com/1313/" target="_blank" rel="noopener noreferrer">
              Regex Golf
            </a>
          </li>
          <li>
            <a href="https://xkcd.com/1638/" target="_blank" rel="noopener noreferrer">
              Backslashes
            </a>
          </li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="mb-4 text-2xl font-semibold">Maintainer</h2>
        <p>
          <a href="https://github.com/tayles" target="_blank" rel="noopener noreferrer">
            David Taylor
          </a>
        </p>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-semibold">License</h2>
        <p>
          MIT License -{' '}
          <a
            href="https://github.com/tayles/regex-to-mermaid/blob/main/LICENSE"
            target="_blank"
            rel="noopener noreferrer"
          >
            View License
          </a>
        </p>
      </section>
    </Prose>
  );
}
