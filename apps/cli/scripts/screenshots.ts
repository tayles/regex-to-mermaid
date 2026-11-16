/**
 * Terminal screenshots with charmbracelet/freeze (installed in the screenshots
 * Docker image). Each entry runs the built CLI and renders its output to PNG.
 *
 *   bun run screenshots            # compare against committed PNGs
 *   bun run screenshots --update   # rewrite baselines
 */
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url).pathname;
const update = process.argv.includes('--update') || process.argv.includes('--update-snapshots');
const grepIndex = process.argv.findIndex((a) => a === '--grep' || a === '-g');
const grep = grepIndex === -1 ? undefined : process.argv[grepIndex + 1];

const SHOTS: { name: string; args: string[] }[] = [
  { name: 'help', args: ['--help'] },
  { name: 'basic', args: ["'foo|bar'"] },
  {
    name: 'options',
    args: ["'^(?<year>\\d{4})-(?<month>\\d{2})$'", '--direction', 'TD', '--theme', 'none'],
  },
];

await mkdir(`${root}screenshots`, { recursive: true });
let failed = 0;
for (const shot of SHOTS.filter((s) => !grep || s.name.includes(grep))) {
  const target = `${root}screenshots/${shot.name}.png`;
  const tmp = `${target}.tmp.png`;
  const command = `node dist/cli.js ${shot.args.join(' ')}`;
  // freeze's native renderer occasionally segfaults on CI; the output is deterministic, so retry.
  let rendered = false;
  for (let attempt = 1; attempt <= 3 && !rendered; attempt += 1) {
    const freeze = Bun.spawnSync(
      [
        'freeze',
        '--execute',
        command,
        '--theme',
        'catppuccin-mocha',
        '--window',
        '--padding',
        '20',
        '--output',
        update ? target : tmp,
      ],
      { cwd: root, stdout: 'inherit', stderr: 'inherit' },
    );
    rendered = freeze.exitCode === 0;
    if (!rendered && attempt < 3) {
      console.warn(`freeze crashed rendering ${shot.name} (attempt ${attempt}); retrying…`);
    }
  }
  if (!rendered) {
    throw new Error(
      `freeze failed for ${shot.name} after 3 attempts (is freeze installed? https://github.com/charmbracelet/freeze)`,
    );
  }
  if (update) {
    console.info(`✓ updated ${shot.name}.png`);
    continue;
  }
  const [a, b] = await Promise.all([readFile(tmp), readFile(target).catch(() => null)]);
  await rm(tmp, { force: true });
  if (!b) {
    failed += 1;
    console.error(`✗ ${shot.name}.png has no baseline yet (run with --update to create it)`);
    await writeFile(`${root}screenshots/${shot.name}.actual.png`, a);
  } else if (Buffer.compare(a, b) !== 0) {
    failed += 1;
    console.error(`✗ ${shot.name}.png differs from baseline (run with --update to accept)`);
    await writeFile(`${root}screenshots/${shot.name}.actual.png`, a);
  } else {
    console.info(`✓ ${shot.name}.png`);
  }
}
if (failed) {
  process.exit(1);
}
