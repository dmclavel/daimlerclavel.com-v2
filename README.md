# daimlerclavel.com

My personal site: one page, built with React, TypeScript and Tailwind CSS.

## Run it

You need Node.js 26 and pnpm 12. The Node version is in `.node-version`, so `fnm use` picks it up. To get pnpm, run `npm install -g pnpm@12` once.

This project only works with pnpm. `npm install` and `npm run` stop with an error.

```bash
pnpm install
pnpm dev
```

## Commands

- `pnpm build`: builds the site into `dist/`, with the page already rendered to HTML
- `pnpm preview`: serves the built site
- `pnpm test`: unit and component tests
- `pnpm test:e2e`: browser tests against the built site. Run `pnpm build` first, and `pnpm exec playwright install chromium` once.
- `pnpm typecheck`, `pnpm lint`, `pnpm format`

## Where things are

- `src/`: the page
- `scripts/prerender.ts`: puts the page's HTML into the build
- `e2e/`: browser tests
- `public/og.png`: link preview image, 1200x630
- `reference/index.html`: the plain HTML version this is being moved from
- `CLAUDE.md` and `docs/`: writing and coding guidelines for AI tools

Netlify builds the site and serves `dist/`.

The previous Gatsby version is at [dmclavel/daimlerclavel.com](https://github.com/dmclavel/daimlerclavel.com).
