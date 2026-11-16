/**
 * Where generated icons go. Outputs are committed so a fresh clone works
 * without running `bun assets:generate`; re-run it after editing logo.svg.
 */
export interface IconTarget {
  /** Repo-relative output directory. */
  dir: string;
  /** PNG sizes (square). */
  sizes: number[];
  /** File name pattern; `{size}` is replaced. */
  pattern: string;
  /** Also write a maskable 512 icon with safe-zone padding. */
  maskable?: boolean;
  /** Also write a 180px apple-touch-icon. */
  appleTouch?: boolean;
  /** Also copy the source SVG as `icon.svg`. */
  svg?: boolean;
}

export const ICON_TARGETS: readonly IconTarget[] = [
  {
    dir: 'apps/web/public/icons',
    sizes: [64, 192, 512],
    pattern: 'icon-{size}.png',
    maskable: true,
    appleTouch: true,
    svg: true,
  },
];

export function iconFileName(pattern: string, size: number): string {
  return pattern.replaceAll('{size}', String(size));
}

/** Every file a target produces, relative to its `dir`. */
export function expectedFiles(target: IconTarget): string[] {
  const files = target.sizes.map((s) => iconFileName(target.pattern, s));
  if (target.maskable) {
    files.push('maskable-512.png');
  }
  if (target.appleTouch) {
    files.push('apple-touch-icon.png');
  }
  if (target.svg) {
    files.push('icon.svg');
  }
  return files;
}

/** Repo-relative path of the generated Open Graph image for the web app. */
export const OG_IMAGE = 'apps/web/public/og-image.png';
