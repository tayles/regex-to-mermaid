import {
  DIRECTIONS,
  type Direction,
  FLAVORS,
  type Flavor,
  THEMES,
  type Theme,
} from '@regex-to-mermaid/core/types';
import { fromUint8Array, toUint8Array } from 'js-base64';
import { deflate, inflate } from 'pako';

import { type RegexFlags, toRegexFlags } from './regex-flags.ts';

/** Everything needed to reproduce a diagram; persisted to localStorage and share links. */
export interface EditorSnapshot {
  regexInput: string;
  flavor: Flavor;
  theme: Theme;
  direction: Direction;
  flags: RegexFlags;
}

/** Path params of the `/vis/$flavor/$theme/$direction/$regex` share route. */
export interface VisParams {
  flavor: string;
  theme: string;
  direction: string;
  regex: string;
}

export const isFlavor = (value: string): value is Flavor =>
  (FLAVORS as readonly string[]).includes(value);
export const isTheme = (value: string): value is Theme =>
  (THEMES as readonly string[]).includes(value);
export const isDirection = (value: string): value is Direction =>
  (DIRECTIONS as readonly string[]).includes(value);

/** Deflate + URL-safe base64 of `{ pattern, flags }` (same format as mermaid.live's `pako:`). */
export function encodeRegexWithFlags(pattern: string, flags: RegexFlags): string {
  const json = JSON.stringify({ pattern, flags });
  return fromUint8Array(deflate(json, { level: 9 }), true);
}

export function decodeRegexWithFlags(
  encoded: string,
): { pattern: string; flags: RegexFlags } | null {
  try {
    const json = inflate(toUint8Array(encoded), { toText: true });
    const data = JSON.parse(json) as { pattern?: unknown; flags?: unknown };
    if (typeof data.pattern !== 'string') {
      return null;
    }
    return { pattern: data.pattern, flags: toRegexFlags(data.flags) };
  } catch {
    return null;
  }
}

export function toVisParams(snapshot: EditorSnapshot): VisParams {
  return {
    flavor: snapshot.flavor,
    theme: snapshot.theme,
    direction: snapshot.direction,
    regex: encodeRegexWithFlags(snapshot.regexInput, snapshot.flags),
  };
}

export function fromVisParams(params: VisParams): EditorSnapshot | null {
  const decoded = decodeRegexWithFlags(params.regex);
  if (
    !decoded ||
    !isFlavor(params.flavor) ||
    !isTheme(params.theme) ||
    !isDirection(params.direction)
  ) {
    return null;
  }
  return {
    regexInput: decoded.pattern,
    flavor: params.flavor,
    theme: params.theme,
    direction: params.direction,
    flags: decoded.flags,
  };
}

/** mermaid.live editor link for a diagram (`#pako:` state, as the live editor writes it). */
export function mermaidLiveUrl(code: string): string {
  const compressed = deflate(new TextEncoder().encode(JSON.stringify({ code })), { level: 9 });
  return `https://mermaid.live/edit#pako:${fromUint8Array(compressed, true)}`;
}
