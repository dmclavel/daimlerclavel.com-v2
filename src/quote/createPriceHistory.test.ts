import { expect, it } from 'vitest';

import { createPriceHistory } from './createPriceHistory.ts';
import { START_PRICE } from './getNextPrice.ts';

it('fills the chart with 40 prices, from the starting price on', () => {
  const history = createPriceHistory(() => 1);

  expect(history).toHaveLength(40);
  expect(history[0]).toBe(START_PRICE);
  expect(history[1]).toBeGreaterThan(START_PRICE);
});
