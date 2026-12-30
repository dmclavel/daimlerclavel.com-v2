import { describe, expect, it } from 'vitest';

import { getChartPath } from './getChartPath.ts';

describe('getChartPath', () => {
  it('steps from the lowest price at the bottom to the highest at the top', () => {
    expect(getChartPath([1, 2, 3])).toBe('M0 78.0H200.0V42.0H400.0V6.0');
  });

  it('draws a flat line when the price does not move', () => {
    expect(getChartPath([1, 1])).toBe('M0 78.0H400.0V78.0');
  });

  it('draws nothing without prices', () => {
    expect(getChartPath([])).toBe('');
  });
});
