# Code standards

For any AI tool that changes code in this repo. The site is being built with React and Tailwind CSS.

Second draft. Rules with a link come from that source. Rules without one are this project's own. Daim's older public repos are not the standard for this one.

## Stack

- React and Tailwind CSS v4
- TypeScript, in strict mode
- Vite, with the page rendered to HTML at build time
- Vitest and Testing Library for logic and components, Playwright for the whole page

Rendering at build time means the content is there before JavaScript loads, for search engines, link previews and slow connections. The title, meta tags and JSON-LD stay in the HTML file for the same reason.

Ask before adding any other dependency. This is one page, so it doesn't need a router, a state library or a component kit.

## Approach

- Make the smallest change that solves the problem. Don't reformat or refactor nearby code in the same commit.
- Use the platform first: `Intl` for dates and numbers, native form controls, CSS before JavaScript.
- Don't build for a need that doesn't exist yet. Extract a component or hook when it's reused, or when it makes the parent easier to read.
- Give each file one responsibility. It exports one function, hook or component and is named after it. New functionality goes in a new file, even when it's closely related.
  - A small helper can stay in the file if nothing else uses it. A constant or type can stay with the function it belongs to.
  - A component shows things. Put timers and other shared behavior in a hook, and calculations in a plain function.
  - ESLint enforces one exported function per file and a limit of 150 lines. It can't judge whether a file does one thing, so check that yourself.
- Delete unused code instead of commenting it out.

## React

- Write function components, one main component per file, named the same as the file.
- Keep rules and calculations in plain functions outside components. Settlement dates, price movement and price formatting shouldn't need React to be tested. ([Pure components](https://react.dev/learn/keeping-components-pure))
- Calculate values during render. Don't copy props or other state into state. ([You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect))
- Use an effect only to sync with something outside React, such as a timer or a media query, and always clean it up. ([Synchronizing with effects](https://react.dev/learn/synchronizing-with-effects))
- Handle events in event handlers, not in effects that watch for a change. ([You might not need an effect](https://react.dev/learn/you-might-not-need-an-effect))
- Keep state as close as possible to where it's used. The ticking price should re-render the quote demo, not the page. ([useMemo notes](https://react.dev/reference/react/useMemo#should-you-add-usememo-everywhere))
- Skip `useMemo`, `useCallback` and `memo` until there's a measured problem. ([useMemo notes](https://react.dev/reference/react/useMemo#should-you-add-usememo-everywhere))
- Rendered output must match between the build and the browser. Dates, random numbers and `matchMedia` differ between them, so read those after the page loads. ([hydrateRoot](https://react.dev/reference/react-dom/client/hydrateRoot))

## TypeScript

- No `any`. Use `unknown` and narrow it. ([no-explicit-any](https://typescript-eslint.io/rules/no-explicit-any/))
- Never cast with `as` or assert with `!`. There are no exceptions, including in tests.
  - Fix the type at its source, or narrow with a check, a type guard or an early return. ([Narrowing](https://www.typescriptlang.org/docs/handbook/2/narrowing.html))
  - Use `satisfies` to check a value against a type. `as const` is fine, because it isn't a cast.
  - If a value should never be missing, check it and throw a clear error.
  - Don't get around this with `any`, `@ts-ignore` or `@ts-expect-error`.
  - ESLint enforces it with `consistent-type-assertions` (`assertionStyle: 'never'`) and `no-non-null-assertion`, both from `typescript-eslint`. ([consistent-type-assertions](https://typescript-eslint.io/rules/consistent-type-assertions/), [no-non-null-assertion](https://typescript-eslint.io/rules/no-non-null-assertion/))
- Type props with an `interface` or `type` next to the component, and let return types be inferred.
- When a fixed set of values is needed, define it once as a constant object and derive the types from it. Don't use enums or repeat the values in a hand-written union. ([Objects vs enums](https://www.typescriptlang.org/docs/handbook/enums.html#objects-vs-enums))

  ```ts
  const LANGUAGES = {
    en: 'en-US',
    it: 'it-IT',
    ja: 'ja-JP',
    ar: 'ar-EG',
  } as const;

  type Languages = typeof LANGUAGES;
  type Language = keyof Languages; // 'en' | 'it' | 'ja' | 'ar'
  type Locale = Languages[Language]; // 'en-US' | 'it-IT' | 'ja-JP' | 'ar-EG'
  ```

- `import type` for types. ([consistent-type-imports](https://typescript-eslint.io/rules/consistent-type-imports/))

## Tailwind

- Define colors and fonts once as theme tokens in the main CSS file with `@theme`. Name colors by role (`ground`, `ink`, `ticket`), not by hue. ([Theme variables](https://tailwindcss.com/docs/theme))
- Color tokens use `light-dark()`, so components rarely need `dark:` variants.
- Use the logical utilities (`ps-`, `pe-`, `ms-`, `me-`, `text-start`), not left and right ones, so Arabic mirrors correctly. ([Logical properties](https://tailwindcss.com/docs/padding#using-logical-properties))
- Write class names in full. Tailwind can't find names built from pieces, such as `text-${color}`. ([Dynamic class names](https://tailwindcss.com/docs/detecting-classes-in-source-files#dynamic-class-names))
- Prefer the built-in scale. An arbitrary value like `w-[37px]` needs a reason.
- When a set of classes repeats, make a component. Avoid `@apply`. ([Managing duplication](https://tailwindcss.com/docs/styling-with-utility-classes#managing-duplication))
- Start with the small-screen layout and add breakpoints only where it breaks. ([Working mobile-first](https://tailwindcss.com/docs/responsive-design#working-mobile-first))

## Style

- Prettier decides formatting, with its Tailwind plugin sorting classes. ESLint checks hooks and accessibility.
- Use full words for names. Booleans start with `is` or `has`. Handlers are `handleX`, and the props that receive them are `onX`.
- Name numbers that carry meaning.
- Comment the reason or the domain rule, not what the line does.
- In JSX text, write apostrophes and quotes as `&rsquo;`, `&ldquo;` and `&rdquo;`, as in `I&rsquo;m`. In JavaScript strings, where those don't work, use `\u2019`, `\u201c` and `\u201d`. Visitors see proper curly marks, and the code has no lookalike characters. ESLint enforces it for JSX text, and for curly marks typed directly in strings.

## Accessibility

Treat a failure here as a bug, not a nice-to-have. The target is [WCAG 2.2](https://www.w3.org/TR/WCAG22/) AA.

- Choose the right element before reaching for ARIA. A button is a `<button>`. ([First rule of ARIA](https://www.w3.org/TR/using-aria/#rule1))
- Don't put `role` or `tabIndex` on something that isn't interactive.
- Everything works by keyboard, with visible focus. Never remove an outline without replacing it. ([2.1.1 Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html), [2.4.7 Focus Visible](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html))
- Controls are at least 44px high. WCAG AA only asks for 24px, so this is stricter on purpose. ([2.5.5 Target Size (AAA)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html), [2.5.8 (AA)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html))
- Don't announce fast-changing values. Announce on request, through `role="status"`. ([4.1.3 Status Messages](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html))
- Anything that updates on its own needs a pause control. ([2.2.2 Pause, Stop, Hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html))
- Respect `prefers-reduced-motion` and `prefers-color-scheme`. ([prefers-reduced-motion](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion))
- Hide decorative graphics with `aria-hidden="true"`. ([1.1.1 Non-text Content](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html))

## Localization

- Format dates, numbers and currency with `Intl` and a full locale tag, such as `it-IT`. Never build them by joining strings. ([Intl](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl))
- Set `lang` and `dir` on any content that changes language. ([3.1.2 Language of Parts](https://www.w3.org/WAI/WCAG22/Understanding/language-of-parts.html), [HTML dir](https://www.w3.org/International/questions/qa-html-dir))
- Allow for longer text. "Settles" becomes "Regolamento" in Italian. ([Text size in translation](https://www.w3.org/International/articles/article-text-size))

## Testing

- Test what the visitor sees and does, not state, hooks or class names. ([Testing Library principles](https://testing-library.com/docs/guiding-principles/), [Playwright best practices](https://playwright.dev/docs/best-practices#testing-philosophy))
- Find elements by role first, then label or text. Use a test ID only when nothing else works. ([Testing Library query priority](https://testing-library.com/docs/queries/about/#priority), [Playwright locators](https://playwright.dev/docs/locators#quick-guide))
- Name a test after the behavior, such as `announces the price when paused`.
- Start with what is most likely to break: settlement dates around weekends and holidays, price formatting in each language, and what is announced on pause.
- Fix the clock and random values, so every run gives the same result. ([Playwright clock](https://playwright.dev/docs/clock))
- Don't use snapshot tests for markup.
- For a bug fix, add a test that fails without the fix.
- Don't chase a coverage number.

Automated tests don't cover how the page looks. For visual changes, also check:

- [ ] 1280, 700 and 360px wide, with no sideways scroll
- [ ] Light and dark mode
- [ ] All four quote languages, including right-to-left Arabic
- [ ] Keyboard only
- [ ] Reduced motion on: the demo starts paused
- [ ] No console errors, including hydration warnings
- [ ] No axe violations

Report which checks you ran and which you skipped. Passing axe doesn't replace a screen reader check. ([Axe in Playwright](https://playwright.dev/docs/accessibility-testing))
