export const CHART_WIDTH = 400;
export const CHART_HEIGHT = 84;

// Keeps the line's thickness inside the chart at its highest and lowest.
const PADDING = 6;

/** Draws prices as a stepped SVG line, scaled to fill the chart. */
export function getChartPath(prices: number[]) {
  const lowest = Math.min(...prices);
  // A flat line has no range, and dividing by zero would break the path.
  const range = Math.max(...prices) - lowest || 1;
  const stepWidth = CHART_WIDTH / (prices.length - 1);
  const drawHeight = CHART_HEIGHT - PADDING * 2;

  return prices
    .map((price, index) => {
      const fromBottom = ((price - lowest) / range) * drawHeight;
      const y = (CHART_HEIGHT - PADDING - fromBottom).toFixed(1);

      return index === 0
        ? `M0 ${y}`
        : `H${(index * stepWidth).toFixed(1)}V${y}`;
    })
    .join('');
}
