import { copyFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

import sharp from 'sharp';

import { ICON_TARGETS, iconFileName, type IconTarget, OG_IMAGE } from './targets.ts';

const ROOT = new URL('../../../', import.meta.url).pathname;
const LOGO = join(ROOT, 'packages/assets/logo.svg');

async function png(size: number, out: string, padding = 0): Promise<void> {
  const inner = Math.round(size * (1 - padding * 2));
  const icon = await sharp(LOGO).resize(inner, inner).png().toBuffer();
  await sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      // Maskable icons need an opaque safe zone: the logo's own green (#18AF5E).
      background: { r: 24, g: 175, b: 94, alpha: padding ? 1 : 0 },
    },
  })
    .composite([{ input: icon, gravity: 'centre' }])
    .png()
    .toFile(out);
}

async function generateTarget(target: IconTarget): Promise<void> {
  const dir = join(ROOT, target.dir);
  await mkdir(dir, { recursive: true });
  for (const size of target.sizes) {
    await png(size, join(dir, iconFileName(target.pattern, size)));
  }
  if (target.maskable) {
    await png(512, join(dir, 'maskable-512.png'), 0.1);
  }
  if (target.appleTouch) {
    await png(180, join(dir, 'apple-touch-icon.png'));
  }
  if (target.svg) {
    await copyFile(LOGO, join(dir, 'icon.svg'));
  }
  console.info(`✓ ${target.dir}`);
}

/** 1200×630 Open Graph card for the web app: logo on the left, tagline on the right. */
async function ogImage(out: string): Promise<void> {
  const logo = await sharp(LOGO).resize(420, 420).png().toBuffer();
  const background = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <defs>
    <linearGradient id="bg" x1="0" y1="1" x2="1" y2="0">
      <stop offset="0%" stop-color="#f0f9ff"/>
      <stop offset="100%" stop-color="#e0e7ff"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect x="60" y="85" width="500" height="460" rx="40" fill="#ffffff" stroke="#e5e7eb"/>
  <g font-family="Inter, Helvetica, Arial, sans-serif" fill="#4b5563">
    <text x="620" y="250" font-size="56" font-weight="700" fill="#111827">Regex to Mermaid</text>
    <text x="620" y="330" font-size="36">Visualize regular expressions</text>
    <text x="620" y="380" font-size="36">as interactive Mermaid diagrams</text>
  </g>
</svg>`);
  await sharp(background)
    .composite([{ input: logo, left: 100, top: 105 }])
    .png()
    .toFile(out);
}

for (const target of ICON_TARGETS) {
  await generateTarget(target);
}
await ogImage(join(ROOT, OG_IMAGE));
console.info(`✓ ${OG_IMAGE}`);
