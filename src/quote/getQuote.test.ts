import { describe, expect, it } from 'vitest';

import { getQuote } from './getQuote.ts';

describe('getQuote', () => {
  it('puts the price halfway between sell and buy, 0.9 pips apart', () => {
    const { sell, buy } = getQuote(1.0842);

    expect(buy - sell).toBeCloseTo(0.00009, 8);
    expect((sell + buy) / 2).toBeCloseTo(1.0842, 8);
  });
});
