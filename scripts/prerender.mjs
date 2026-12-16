// Prerender the portfolio App to static HTML and inject it into dist/index.html.
// Runs as the final step of `npm run build`. The SSR bundle goes to a temporary
// directory outside dist which is removed afterwards, so CI still ships dist only.
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const ROOT_PLACEHOLDER = '<div id="root"></div>';

const root = process.cwd();
// Inside the project so the SSR bundle resolves node_modules; removed afterwards.
await mkdir(path.join(root, 'node_modules', '.tmp'), { recursive: true });
const tmp = await mkdtemp(path.join(root, 'node_modules', '.tmp', 'portfolio-ssr-'));

try {
  await build({
    root,
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.tsx',
      outDir: tmp,
      emptyOutDir: false,
    },
  });

  const files = await readdir(tmp);
  const entry = files.find((f) => f.startsWith('entry-server') && f.endsWith('.js'));
  if (!entry) {
    throw new Error(`SSR bundle not found in ${tmp}: ${files.join(', ')}`);
  }
  const mod = await import(pathToFileURL(path.join(tmp, entry)).href);
  if (typeof mod.render !== 'function') {
    throw new Error('SSR bundle does not export render()');
  }
  const html = mod.render();
  if (typeof html !== 'string' || !html.includes('id="hero-heading"')) {
    throw new Error('SSR render output is missing expected hero content');
  }

  const indexPath = path.join(root, 'dist', 'index.html');
  const index = await readFile(indexPath, 'utf8');
  if (!index.includes(ROOT_PLACEHOLDER)) {
    throw new Error('dist/index.html has no empty root placeholder to inject into');
  }
  if (index.indexOf(ROOT_PLACEHOLDER) !== index.lastIndexOf(ROOT_PLACEHOLDER)) {
    throw new Error('dist/index.html root placeholder is not unique');
  }
  await writeFile(indexPath, index.replace(ROOT_PLACEHOLDER, `<div id="root">${html}</div>`));
  console.log('prerender: injected SSR markup into dist/index.html');
} finally {
  await rm(tmp, { recursive: true, force: true });
}
