import { describe, expect, it } from 'vitest';

import { formatAmount } from './formatAmount.ts';
import { LANGUAGES } from './languages.ts';

describe('formatAmount', () => {
  it.each([
    [LANGUAGES.en, /^€1,250,000$/],
    [LANGUAGES.it, /^1\.250\.000\s€$/],
    [LANGUAGES.ja, /^€1,250,000$/],
    [LANGUAGES.ar, /١٬٢٥٠٬٠٠٠\s€/],
  ])('shows whole euros in %s', (locale, expected) => {
    expect(formatAmount(1_250_000, locale)).toMatch(expected);
  });
});
