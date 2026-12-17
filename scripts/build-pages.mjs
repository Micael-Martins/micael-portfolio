import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { projects } from '../src/app/previa/catalog.ts';

// Isolate the static build from the running dev server and the prototype routes.
const basePath = process.env.PAGES_BASE_PATH ?? '/micael-portfolio';
if (!/^(\/[\w.-]+)?$/.test(basePath)) throw new Error('Invalid PAGES_BASE_PATH');
const stage = mkdtempSync(join(tmpdir(), 'mi-pages-'));
try {
  const copy = file => cpSync(file, join(stage, file), { recursive: true });
  for (const path of ['package.json', 'tsconfig.json', 'postcss.config.mjs']) copy(path);
  cpSync('src', join(stage, 'src'), {
    recursive: true,
    filter: path => resolve(path) !== resolve('src/app/projetos'),
  });
  symlinkSync(resolve('node_modules'), join(stage, 'node_modules'), 'junction');
  const files = new Set(['retrato-barba.png', 'original.jpg', 'manrope.woff2', 'OFL.txt',
    'audio/tap.wav', 'audio/snap.wav', 'audio/LICENSE.txt']);
  for (const project of projects) {
    if (project.icon) files.add(project.icon);
    for (const screen of project.screens ?? []) files.add(screen);
  }
  for (const file of files) copy('public/previa/' + file);
  copy('public/previa/iphone');
  copy('public/previa/moody');
  writeFileSync(join(stage, 'src/app/page.tsx'), `
    import Portfolio, { metadata as preview } from './previa/page';
    export const metadata = { ...preview, robots: { index: true, follow: true } };
    export default Portfolio;
  `);
  writeFileSync(join(stage, 'next.config.mjs'), 'export default ' + JSON.stringify({
    basePath, output: 'export', trailingSlash: true, images: { unoptimized: true },
  }));
  execFileSync(process.execPath, [resolve('node_modules/next/dist/bin/next'), 'build'], {
    cwd: stage, stdio: 'inherit', env: { ...process.env, NEXT_PUBLIC_BASE_PATH: basePath },
  });
  rmSync('out/pages', { recursive: true, force: true });
  cpSync(join(stage, 'out'), 'out/pages', { recursive: true });
} finally {
  rmSync(stage, { recursive: true, force: true });
}
