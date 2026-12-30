import { describe, expect, it } from 'vitest';

import { formatPrice } from './formatPrice.ts';
import { LANGUAGES } from './languages.ts';

describe('formatPrice', () => {
  it.each([
    [LANGUAGES.en, '1.08421', ['1.08', '42', '1']],
    [LANGUAGES.it, '1,08421', ['1,08', '42', '1']],
    [LANGUAGES.ja, '1.08421', ['1.08', '42', '1']],
    [LANGUAGES.ar, '١٫٠٨٤٢١', ['١٫٠٨', '٤٢', '١']],
  ])('splits out the pips in %s', (locale, text, [before, pips, after]) => {
    expect(formatPrice(1.08421, locale)).toEqual({
      text,
      beforePips: before,
      pips,
      afterPips: after,
    });
  });

  it('keeps zeros at the end', () => {
    expect(formatPrice(1.08, LANGUAGES.en).text).toBe('1.08000');
  });
});
