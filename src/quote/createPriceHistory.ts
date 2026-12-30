import { getNextPrice, START_PRICE } from './getNextPrice.ts';

const POINTS = 40;

/** Makes up the prices before the visit, so the chart starts full. */
export function createPriceHistory(random = Math.random) {
  const history = [START_PRICE];
  let price = START_PRICE;

  while (history.length < POINTS) {
    price = getNextPrice(price, random);
    history.push(price);
  }

  return history;
}
