# daimlerclavel.com

Daim's personal site: one page, being built with React and Tailwind CSS. The plain HTML version in `reference/index.html` is the reference for its design and behavior until the React version goes live. Its wording is out of date.

## Read first

- Before writing or editing any prose (site copy, README, commits, PRs), read [docs/writing.md](docs/writing.md).
- Before changing code, read [docs/code.md](docs/code.md).

Both are drafts that Daim is still correcting. If one conflicts with what Daim says, follow Daim and update the file.

## Commands

- Use pnpm for everything, never `npm`, `npx` or `yarn`. Run tools with `pnpm exec`. Commit `pnpm-lock.yaml` and no other lockfile.
- The commands are in [README.md](README.md). Before you say a change is done, run `typecheck`, `lint`, `format:check`, `test`, `build` and `test:e2e`, in that order for the last two.
- On Windows, run `pnpm test` from a path that starts with `C:`, not `c:`. Vitest fails with "failed to find the current suite" otherwise.
- TypeScript stays on 6 and ESLint on 9 until `typescript-eslint` and `eslint-plugin-jsx-a11y` support newer versions.

## Rules

- This repo is public. Keep private notes, client details and anything about Adaptive's internal work out of it.
- `context/` is private and ignored by Git. Don't commit it or quote it in tracked files.
- Ask before you push, deploy, or change Netlify or DNS settings.
- Netlify serves `dist/`. Everything in `public/` is copied there, so keep documents out of it.
- The current site copy is a draft. Don't treat it as approved or as a sample of Daim's voice.

## Design decisions to keep

Change these only if Daim asks.

- **Color:** mint `#31FFCE` is the light background. Dark mode puts mint on deep teal `#07363A`. Colors are CSS variables that use `light-dark()`.
- **Type:** Readex Pro, because it covers Latin and Arabic. Japanese uses the system font.
- **Quote demo:** prices are simulated, and the page says so.
  - The large middle digits are the pips, as on a real FX ticket.
  - Screen readers hear a price when the visitor pauses, not on every tick.
  - The demo starts paused under `prefers-reduced-motion`.
  - Settlement is two business days out. It skips weekends, December 25 and January 1 only.
- **Left out on purpose:** the timeline, university, Spiralytics, Battleship, the v1 portfolio, Twitter, CodePen and the 2023 CV.

`public/og.png` is a picture of the page, including the intro text. If the intro or the colors change, it needs remaking.
