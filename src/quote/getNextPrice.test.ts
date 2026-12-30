import { describe, expect, it } from 'vitest';

import { getNextPrice, START_PRICE } from './getNextPrice.ts';

const noStep = () => 0.5;
const highestStep = () => 1;
const lowestStep = () => 0;

describe('getNextPrice', () => {
  it('moves up or down by about one pip at most', () => {
    expect(getNextPrice(START_PRICE, highestStep)).toBeCloseTo(1.084365, 8);
    expect(getNextPrice(START_PRICE, lowestStep)).toBeCloseTo(1.084145, 8);
  });

  it('is pulled back towards the starting price', () => {
    expect(getNextPrice(1.09, noStep)).toBeLessThan(1.09);
    expect(getNextPrice(1.08, noStep)).toBeGreaterThan(1.08);
  });

  it('stays realistic when every tick goes the same way', () => {
    let price = START_PRICE;
    for (let tick = 0; tick < 1000; tick += 1) {
      price = getNextPrice(price, highestStep);
    }

    expect(price).toBeLessThan(START_PRICE + 0.0015);
  });
});
