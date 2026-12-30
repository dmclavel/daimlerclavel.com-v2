import { describe, expect, it } from 'vitest';

import { formatDate } from './formatDate.ts';
import { LANGUAGES } from './languages.ts';

describe('formatDate', () => {
  it.each([
    [LANGUAGES.en, 'January 4, 2027'],
    [LANGUAGES.it, '4 gennaio 2027'],
    [LANGUAGES.ja, '2027年1月4日'],
    [LANGUAGES.ar, '٤ يناير ٢٠٢٧'],
  ])('writes the date in full in %s', (locale, expected) => {
    expect(formatDate(new Date(2027, 0, 4), locale)).toBe(expected);
  });
});
