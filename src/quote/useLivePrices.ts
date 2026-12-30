import { useEffect, useState } from 'react';

import { createPriceHistory } from './createPriceHistory.ts';
import { getNextPrice, START_PRICE } from './getNextPrice.ts';

const TICK_MS = 1000;

const getLatest = (history: number[]) => history.at(-1) ?? START_PRICE;

/** Moves the price every second while `isRunning` is true. */
export function useLivePrices(isRunning: boolean) {
  const [history, setHistory] = useState(() => createPriceHistory());

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setHistory((current) => [
        ...current.slice(1),
        getNextPrice(getLatest(current)),
      ]);
    }, TICK_MS);

    return () => clearInterval(timer);
  }, [isRunning]);

  return { history, price: getLatest(history) };
}
