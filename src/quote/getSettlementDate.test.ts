import { describe, expect, it } from 'vitest';

import { getSettlementDate } from './getSettlementDate.ts';

describe('getSettlementDate', () => {
  it.each([
    ['midweek', new Date(2026, 5, 1), new Date(2026, 5, 3)],
    [
      'over a weekend, from Thursday',
      new Date(2026, 5, 4),
      new Date(2026, 5, 8),
    ],
    ['over a weekend, from Friday', new Date(2026, 5, 5), new Date(2026, 5, 9)],
    ['from a Saturday', new Date(2026, 5, 6), new Date(2026, 5, 9)],
    ['over Christmas Day', new Date(2026, 11, 24), new Date(2026, 11, 29)],
    ['over New Year', new Date(2026, 11, 30), new Date(2027, 0, 4)],
  ])('settles two business days later %s', (_, tradeDate, expected) => {
    expect(getSettlementDate(tradeDate)).toEqual(expected);
  });

  it('leaves the trade date unchanged', () => {
    const tradeDate = new Date(2026, 5, 1);

    getSettlementDate(tradeDate);

    expect(tradeDate).toEqual(new Date(2026, 5, 1));
  });
});
