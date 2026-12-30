# daimlerclavel.com

My personal site: one page, built with React, TypeScript and Tailwind CSS.

## Run it

You need Node.js 26. The version is in `.node-version`, so `fnm use` picks it up.

```bash
npm install
npm run dev
```

## Commands

- `npm run build`: builds the site into `dist/`, with the page already rendered to HTML
- `npm run preview`: serves the built site
- `npm test`: unit and component tests
- `npm run test:e2e`: browser tests against the built site. Run `npm run build` first, and `npx playwright install chromium` once.
- `npm run typecheck`, `npm run lint`, `npm run format`

## Where things are

- `src/`: the page
- `scripts/prerender.ts`: puts the page's HTML into the build
- `e2e/`: browser tests
- `public/og.png`: link preview image, 1200x630
- `reference/index.html`: the plain HTML version this is being moved from
- `CLAUDE.md` and `docs/`: writing and coding guidelines for AI tools

Netlify builds the site and serves `dist/`.

The previous Gatsby version is at [dmclavel/daimlerclavel.com](https://github.com/dmclavel/daimlerclavel.com).
