// Puts the page's HTML into dist/index.html, so the content is there before
// JavaScript loads. Runs after `vite build`.
import { readFile, writeFile } from 'node:fs/promises';

import { createServer } from 'vite';

const PAGE = 'dist/index.html';
const EMPTY_ROOT = '<div id="root"></div>';

const server = await createServer({
  appType: 'custom',
  logLevel: 'error',
  server: { middlewareMode: true, ws: false },
});

try {
  const entry: Record<string, unknown> = await server.ssrLoadModule(
    '/src/entry-server.tsx'
  );
  const { html } = entry;
  if (typeof html !== 'string' || html === '') {
    throw new Error('entry-server.tsx did not render any HTML.');
  }

  const page = await readFile(PAGE, 'utf8');
  if (!page.includes(EMPTY_ROOT)) {
    throw new Error(`${PAGE} has no ${EMPTY_ROOT} to fill.`);
  }

  await writeFile(
    PAGE,
    page.replace(EMPTY_ROOT, () => `<div id="root">${html}</div>`)
  );
  console.log(`Rendered ${html.length} characters into ${PAGE}`);
} finally {
  await server.close();
}
