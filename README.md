# regex-to-mermaid

[![regex-to-mermaid logo](https://raw.githubusercontent.com/tayles/regex-to-mermaid/main/docs/regex-to-mermaid-logo.png)](https://npmjs.com/package/regex-to-mermaid)

A TypeScript library and CLI tool to visualize regular expressions as [Mermaid](https://mermaid.js.org) flowchart diagrams.

For example, visualise this:

```regex
^(?<protocol>https?:\/\/)?(?<domain>[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})(?<path>\/.*)?$
```

as this:

![regex-to-mermaid example](https://raw.githubusercontent.com/tayles/regex-to-mermaid/main/diagrams/url.mermaid-diagram.png)

**[View this in the Mermaid Live Editor](https://mermaid.live/edit#pako:eNqVVm1v2jAQ_iuW20rrlgRwICEpglFg_bIXqdunLh3yEgPRQhw5Rn1B_PfZjgtxaLc2H1DO53uex8fdOVsY04TAEC4ZLlbg83WUA4Dj-EfKMxKCCF6TJbkPwa93o0HBKKcxzYYrzotyFEbiaamf85FwJ3SN03z4E9uPY_umbQeOfftBuh29dLtF1u5cAmG-GqpA5_356DSCmnRKyphJ0iuSE4Y5ScBdyleASQ02p_aaMMGRfOw4bceVYTLw7Ax8FWco5XvJMeMft6Bc4ULIX9hxymKwu5C-RZq_4MFlSRhPaT7vvIvgr8FvNhykw0G5xlk2vCTLNC-VkEGrWhq00mEEz8Mw3EcqnCzlQnamUGSOqj161diBxI7S5PlWSBycHZM8B-AKgLDVOt4QrzCbx5kQpmSM8weQ0TvCYlwSSSgXNkVhLiTpMuXScIDdUJUTQBlYU0aOhUkuW3EZ2rqaV7pxLNb-qRK9SuVBEXqznp5gaL2cSq8p1-S7IYy-TFkHPJSRPNOpCTPLk9cUkS7o75vfqiGrotYGyPGaJPMYF3zDyLwDfkZQo590nmDBU5cC7RISDqUl5Oh9EbyV2LWiNU1kmq40SZ5UCl9QhOqK0F5RNRj2hPUKNUm6RxvQa2jdOq17SISYMm9NQs80PYNe_C-zZFkbNMC27frwaA4T5d_n1xwRhg-Zw8HwuWbfK189hUddb0R3zc5sRqOjbjSie2YfGT7PbKJGLlCzI5RfjOBajfOHrEqmnuBqJc2XSpJUMyWLA4QIzrLw5NKb-uO-VXJG_5DwJHAnXX9qiXqnLDxpq-fCANAKdfinYHIZTPbhMy_ouP1_hR9mypOA7tifenuE_syfTNwjBH2sK0Y3xbPnUiVs6xLW0NNgNp66_zubhh4XRfagCSYStcplJbUxKaxGn1rNBjLUXEBLfA6kCQw52xAL6ltXfCRsJUME-Yqsibh_xGtCFniTcXkX70RYgfMbStdPkULccgXDBc5KYW2KRNzp0xSLJl7vV5noL8ImdJNzGHo9hQHDLbwXluv02_3A77U7yO_5bc-CDzBEPnICNwi8ftfr9F0X7Sz4qEjbTt_vBuLx3QChAHVdC5Ik5ZR9qT5y1LfO7i-AWPEJ)**

**[View more examples](./EXAMPLES.md)**

## Features

- 🎓 **Visual Regex Understanding** - Convert complex regex patterns into intuitive flowcharts
- 🌐 **Wide Support** - Mermaid diagrams are embeddable in various tools like GitHub, GitLab, VS Code, Notion, Obsidian, Docusaurus and more
- 🔗 **Easy Sharing** - Share visual regex diagrams in documentation, presentations, or code reviews
- 📦 **CLI & Library** - Use as a command-line tool or integrate into your projects
- 🔍 **Comprehensive Support** - Handles capture groups, lookaheads, lookbehinds, and more
- 🎨 **Multiple Themes** - Choose from default, neutral, dark, forest, or no styling
- ⚡ **Fast & Modern** - Built with TypeScript as an ESM library for optimal performance

## Installation

```shell
bun install -g regex-to-mermaid
```

```shell
pnpm install -g regex-to-mermaid
```

```shell
npm install -g regex-to-mermaid
```

```shell
yarn global add regex-to-mermaid
```

## CLI Usage

Basic:

```shell
regex-to-mermaid 'foo|bar'
```

All options:

```shell
regex-to-mermaid 'foo|bar' \
  --theme default \
  --direction LR \
  --flavor auto \
  --output diagram.mmd
```

### Options

| Short | Argument      | Description                                                           | Default   |
| ----- | ------------- | --------------------------------------------------------------------- | --------- |
| `-d`  | `--direction` | Diagram direction: `LR` (left-right) or `TD` (top-down)               | `LR`      |
| `-f`  | `--flavor`    | Regex flavor: `regexp` (ECMAScript), or `auto` (detect automatically) | `auto`    |
| `-t`  | `--theme`     | Mermaid theme: `default`, `neutral`, `dark`, `forest`, or `none`      | `default` |
| `-o`  | `--output`    | Output file (if not specified, outputs to stdout)                     | `stdout`  |

### Image Generation

Pipe to [@mermaid-js/mermaid-cli](https://npmjs.com/package/@mermaid-js/mermaid-cli) to output an SVG or PNG image:

```shell
regex-to-mermaid 'foo|bar' | \
  npx @mermaid-js/mermaid-cli \
    --input - \
    --output diagram.png
```

### Generate a mermaid.live Link

Generate a shareable link to view and edit the diagram in the [Mermaid Live Editor](https://mermaid.live):

```shell
regex-to-mermaid 'foo|bar' | jq -Rscj '{code: .}' | gzip -n -c -9 | base64 -w0 | tr '/+' '_-' | awk '{printf "https://mermaid.live/edit#pako:%s\n", $0}'
```

- `jq -Rscj '{code: .}'` uses [jq](https://jqlang.org) to create a minimal JSON state object with the Mermaid code
  - `-R` tells jq to treat the input as a raw string
  - `-s` reads the entire input stream into a single string
  - `-c` ensures the output JSON is on a single line
  - `-j` joins the output without a newline
- `gzip -n -c -9` compresses the JSON with maximum compression
  - `-n` omits the original filename and timestamp for consistent output
  - `-c` writes to standard output
  - `-9` uses the highest compression level
- `base64 -w0` encodes the compressed data in base64
  - `-w0` disables line wrapping
- `tr '/+' '_-'` makes the base64 URL-safe
- `awk '{printf "https://mermaid.live/edit#pako:%s\n", $0}'` constructs the final URL

## Library Usage

```typescript
import { regexToMermaid } from 'regex-to-mermaid';

const diagram = regexToMermaid('foo|bar');

console.log(diagram);
```

### API

```typescript
function regexToMermaid(
  pattern: string | RegExp,
  options?: {
    direction?: 'LR' | 'TD'; // Default: 'LR'
    flavor?: 'regexp' | 'auto'; // Default: 'auto'
    theme?: 'default' | 'neutral' | 'dark' | 'forest' | 'none'; // Default: 'default'
  },
): string;
```

## Themes

See available [THEMES.md](./THEMES.md).

## Supported Flavors

| Flavor                                       | Usage          | Support                                  |
| -------------------------------------------- | -------------- | ---------------------------------------- |
| RegExp _(ECMAScript)_                        | JavaScript     | ✅ Supported, up to and including ES2025 |
| PCRE2                                        | PHP >= 7.3     | 🚧 Limited support                       |
| PCRE _(Perl Compatible Regular Expressions)_ | PHP < 7.3, R   | 🚧 Limited support                       |
| BRE _(POSIX Basic)_                          | sed, grep, etc | 🚧 Limited support                       |
| ERE _(POSIX Extended)_                       | egrep, etc     | 🚧 Limited support                       |
| Python                                       | Python         | 🚧 Limited support                       |
| RE2                                          | Go             | 🚧 Limited support                       |
| Rust                                         | Rust           | 🚧 Limited support                       |
| Java                                         | Java           | 🚧 Limited support                       |
| .NET                                         | .NET / C#      | 🚧 Limited support                       |
| Ruby                                         | Ruby           | 🚧 Limited support                       |

> [!WARNING]
> Only the `RegExp` flavor is supported at this time. Other flavors are supported where there is overlap with the `RegExp` syntax

## Where can I use this?

[GitHub supports Mermaid diagrams](https://github.blog/developer-skills/github/include-diagrams-markdown-files-mermaid/) in readme files, pull requests comments, and code reviews, making this a handy tool to visualise and collaborate on complex regex patterns in your codebase.

The [Mermaid docs lists many other integrations](https://mermaid.js.org/ecosystem/integrations-community.html), meaning you can share your visualisations where you need. If something isn't natively supported, you can always [generate a PNG or SVG image](#image-generation).

## Why?

Regular expressions are powerful but often hard to read and understand, especially as they grow in complexity. Visualising regex patterns can make them more accessible, helping developers to quickly grasp their structure and logic. This can be particularly useful for:

- 🎓 **Education** - Helping newcomers understand regex concepts visually
- 📚 **Documentation** - Enhancing technical documentation with clear visual representations
- 🤝 **Collaboration** - Facilitating discussions about regex patterns in code reviews or team meetings
- 🐛 **Debugging** - Making it easier to spot errors or inefficiencies in regex patterns

---

## Online Visualizer

Try it in the browser at **[tayles.github.io/regex-to-mermaid](https://tayles.github.io/regex-to-mermaid/)**: edit a pattern, switch flavor, direction and theme, export SVG/PNG, open the diagram in Mermaid Live, or copy a shareable link.

## Local Development

This repository is a [Bun](https://bun.sh) + [Turborepo](https://turborepo.com) monorepo:

| Path                      | What                                                                     |
| ------------------------- | ------------------------------------------------------------------------ |
| `packages/core`           | The library (parser, renderer, themes)                                   |
| `apps/cli`                | The published `regex-to-mermaid` npm package: CLI + library entry point  |
| `apps/web`                | The online visualizer (Vite + TanStack Router), deployed to GitHub Pages |
| `apps/design`             | Ladle playground for the web UI components                               |
| `packages/*`, `tooling/*` | Shared UI components, features, assets and build/test presets            |

```bash
# Clone the repository
git clone https://github.com/tayles/regex-to-mermaid.git
cd regex-to-mermaid

# Install dependencies
bun install

# Run the visualizer at http://localhost:3000/regex-to-mermaid/
bun dev:web

# Build and run the CLI from source
bun run build:cli
node apps/cli/dist/cli.js 'foo|bar'

# Run tests
bun run test

# Format, lint, typecheck (fix / check)
bun fix
bun check

# Regenerate EXAMPLES.md, THEMES.md and TEST-CASES.md
bun docs:generate
```

See [AGENTS.md](AGENTS.md) and [docs/](docs/getting-started.md) for the full workflow.

## Tech Stack

| Project                                                                                                                                                                                    | Description                 |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------- |
| [![TypeScript](https://img.shields.io/badge/typescript-007ACC.svg?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)                                    | Typesafe JavaScript         |
| [![Bun](https://img.shields.io/badge/bun-000000.svg?style=for-the-badge&logo=bun&logoColor=white)](https://bun.sh)                                                                         | Fast JavaScript runtime     |
| [![Mermaid](https://img.shields.io/badge/mermaid-FF3670.svg?style=for-the-badge&logo=mermaid&logoColor=white)](https://mermaid.js.org)                                                     | Diagram generation          |
| [![oxc](https://img.shields.io/badge/oxc-oxlint%20%2B%20oxfmt-1c1c1c.svg?style=for-the-badge)](https://oxc.rs)                                                                             | Code formatting & linting   |
| [![@eslint-community/regexpp](https://img.shields.io/badge/eslint--community-regexpp-4b32c3.svg?style=for-the-badge&logo=eslint)](https://www.npmjs.com/package/@eslint-community/regexpp) | Modern regex parsing to AST |

## xkcd References

- [Regular Expressions](https://xkcd.com/208/)
- [Perl Problems](https://xkcd.com/1171/)
- [Regex Golf](https://xkcd.com/1313/)
- [Backslashes](https://xkcd.com/1638/)

## Maintainers

- [David Taylor](https://github.com/tayles)
