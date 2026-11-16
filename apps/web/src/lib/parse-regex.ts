import { isRegexFlag, type RegexFlags } from './regex-flags.ts';

export interface ParsedRegex {
  pattern: string;
  flags: Partial<RegexFlags>;
}

/**
 * Parses a regex string that may be in the format /pattern/flags
 * and extracts the pattern and flags separately.
 *
 * Examples:
 * - "/hello/gi" -> { pattern: "hello", flags: { g: true, i: true } }
 * - "hello" -> { pattern: "hello", flags: {} }
 * - "/hello/" -> { pattern: "hello", flags: {} }
 */
export function parseRegexInput(input: string): ParsedRegex {
  const trimmed = input.trim();
  const match = /^\/(.*)\/([dgimsuvy]*)$/su.exec(trimmed);

  if (!match) {
    return { pattern: trimmed, flags: {} };
  }

  const [, pattern = '', flagsStr = ''] = match;
  const flags: Partial<RegexFlags> = {};
  for (const char of flagsStr) {
    if (isRegexFlag(char)) {
      flags[char] = true;
    }
  }
  return { pattern, flags };
}
