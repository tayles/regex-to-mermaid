/**
 * Example regex patterns organized by category for testing the LiveRegexEditor
 *
 * Copy and paste these into the editor to see how different
 * regex patterns are visualized as Mermaid diagrams
 */

export const REGEX_EXAMPLES = {
  basic: {
    label: 'Basic Patterns',
    patterns: {
      'email-simple': {
        pattern: '/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$/',
        description: 'Simple email validation',
      },
      'url-simple': {
        pattern: '/^https?:\\/\\/[^\\s]+$/',
        description: 'Basic URL validation (http/https)',
      },
      username: {
        pattern: '/^[a-zA-Z0-9_]{3,16}$/',
        description: 'Username (3-16 alphanumeric + underscore)',
      },
      'hex-color': {
        pattern: '/^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$/',
        description: 'Hex color code with optional #',
      },
    },
  },
  dates: {
    label: 'Date Formats',
    patterns: {
      'date-iso': {
        pattern: '/(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/',
        description: 'ISO date format with named groups (YYYY-MM-DD)',
      },
      'date-us': {
        pattern: '/(?<month>\\d{1,2})\\/(?<day>\\d{1,2})\\/(?<year>\\d{4})/',
        description: 'US date format (MM/DD/YYYY)',
      },
    },
  },
  phones: {
    label: 'Phone Numbers',
    patterns: {
      'phone-us': {
        pattern: '/^\\+?1?[-.]?\\(?([0-9]{3})\\)?[-.]?([0-9]{3})[-.]?([0-9]{4})$/',
        description: 'US phone number with optional country code',
      },
      'phone-international': {
        pattern: '/^\\+[1-9]\\d{1,14}$/',
        description: 'International phone number format (E.164)',
      },
    },
  },
  advanced: {
    label: 'Advanced',
    patterns: {
      password: {
        pattern: '/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$/',
        description: 'Strong password (min 8 chars, upper, lower, digit, special)',
      },
      ipv4: {
        pattern:
          '/^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/',
        description: 'IPv4 address validation',
      },
      'url-complex': {
        pattern:
          '/^https?:\\/\\/(?:www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b(?:[-a-zA-Z0-9()@:%_\\+.~#?&\\/=]*)$/',
        description: 'Comprehensive URL validation',
      },
      balanced: {
        pattern: '/^(\\w+)\\s*=\\s*(.+)$/',
        description: 'Key-value pair extraction',
      },
      markdown: {
        pattern: '/^#{1,6}\\s+(.+)$/',
        description: 'Markdown heading extraction',
      },
      'css-class': {
        pattern: '/\\.([a-zA-Z_][a-zA-Z0-9_-]*)\\s*\\{/',
        description: 'CSS class selector',
      },
    },
  },
  unicode: {
    label: 'Unicode',
    patterns: {
      emoji: {
        pattern: '/\\p{Emoji}/v',
        description: 'Unicode emoji detection',
      },
      japanese: {
        pattern: '/\\p{Script=Hiragana}|\\p{Script=Katakana}|\\p{Script=Han}/v',
        description: 'Japanese scripts (Hiragana, Katakana, Kanji)',
      },
    },
  },
  assertions: {
    label: 'Assertions',
    patterns: {
      'lookahead-price': {
        pattern: '/\\$(?=\\d+\\.\\d{2})/',
        description: 'Match $ before price',
      },
      'lookbehind-at': {
        pattern: '/(?<=@)\\w+/',
        description: 'Match text after @',
      },
      'negative-lookahead': {
        pattern: '/\\d+(?!\\.)/',
        description: 'Number not followed by decimal',
      },
      'negative-lookbehind': {
        pattern: '/(?<!-)\\d+/',
        description: 'Number not preceded by minus',
      },
    },
  },
  backreferences: {
    label: 'Backreferences',
    patterns: {
      'duplicate-words': {
        pattern: '/\\b(\\w+)\\s+\\1\\b/gi',
        description: 'Find duplicate consecutive words',
      },
      'html-tag': {
        pattern: '/<([a-z]+)([^>]*)>.*?<\\/\\1>/i',
        description: 'Match opening and closing HTML tags',
      },
      'quoted-string': {
        pattern: '/([\'"])(?:(?=(\\\\?))\\2.)*?\\1/',
        description: 'Match quoted strings with escape support',
      },
    },
  },
  quantifiers: {
    label: 'Quantifiers',
    patterns: {
      'optional-s': {
        pattern: '/cats?/',
        description: "Optional 's' for plurals",
      },
      'one-or-more': {
        pattern: '/a+/',
        description: "One or more 'a'",
      },
      'zero-or-more': {
        pattern: '/a*/',
        description: "Zero or more 'a'",
      },
      exact: {
        pattern: '/\\d{3}/',
        description: 'Exactly 3 digits',
      },
      range: {
        pattern: '/\\d{3,5}/',
        description: '3 to 5 digits',
      },
      lazy: {
        pattern: '/.*?/',
        description: 'Lazy match any character',
      },
      vowels: {
        pattern: '/[aeiou]/i',
        description: 'Match vowels (case-insensitive)',
      },
      'not-vowels': {
        pattern: '/[^aeiou]/i',
        description: 'Match non-vowels',
      },
      alphanumeric: {
        pattern: '/[a-zA-Z0-9]/',
        description: 'Alphanumeric characters',
      },
      'starts-with': {
        pattern: '/^Hello/',
        description: "String starts with 'Hello'",
      },
      'ends-with': {
        pattern: '/world$/',
        description: "String ends with 'world'",
      },
      'word-boundary': {
        pattern: '/\\bword\\b/',
        description: "Whole word 'word'",
      },
      simple: {
        pattern: '/cat|dog/',
        description: "Match 'cat' or 'dog'",
      },
      complex: {
        pattern: '/^(get|post|put|delete)$/i',
        description: 'HTTP methods',
      },
    },
  },
  groups: {
    label: 'Groups',
    patterns: {
      capturing: {
        pattern: '/(\\d{3})-(\\d{4})/',
        description: 'Phone number with capturing groups',
      },
      'non-capturing': {
        pattern: '/(?:\\d{3})-\\d{4}/',
        description: 'Phone number without capturing',
      },
      named: {
        pattern: '/(?<area>\\d{3})-(?<number>\\d{4})/',
        description: 'Phone number with named groups',
      },
      'case-insensitive-group': {
        pattern: '/(?i:hello) world/',
        description: "Case-insensitive 'hello' only",
      },
      recursion: {
        pattern: '/(a(?1)?b)/',
        description: 'PCRE recursive pattern',
      },
      conditionals: {
        pattern: '/(?(1)yes|no)/',
        description: 'PCRE conditional pattern',
      },
    },
  },
} as const;

// Derived types
export type CategoryKey = keyof typeof REGEX_EXAMPLES;
export type PatternKey = {
  [K in CategoryKey]: keyof (typeof REGEX_EXAMPLES)[K]['patterns'];
}[CategoryKey];

export interface RegexExample {
  slug: string;
  category: CategoryKey;
  pattern: string;
  description: string;
}

/** Every example, flattened in display order (used for routes, the sidebar and the sitemap). */
export const EXAMPLE_LIST: readonly RegexExample[] = (
  Object.entries(REGEX_EXAMPLES) as [CategoryKey, (typeof REGEX_EXAMPLES)[CategoryKey]][]
).flatMap(([category, data]) =>
  Object.entries(data.patterns).map(([slug, example]) => ({
    slug,
    category,
    pattern: example.pattern,
    description: example.description,
  })),
);

export function findExample(slug: string): RegexExample | undefined {
  return EXAMPLE_LIST.find((example) => example.slug === slug);
}
