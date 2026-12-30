import { CHART_HEIGHT, CHART_WIDTH, getChartPath } from './getChartPath.ts';

interface PriceChartProps {
  history: number[];
}

export function PriceChart({ history }: PriceChartProps) {
  return (
    <svg
      aria-hidden="true"
      preserveAspectRatio="none"
      viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
      className="mt-4.5 mb-5 h-21 w-full"
    >
      <path
        d={getChartPath(history)}
        vectorEffect="non-scaling-stroke"
        className="fill-none stroke-accent stroke-3"
      />
    </svg>
  );
}
