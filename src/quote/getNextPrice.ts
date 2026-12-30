// Halfway between a sell price of 1.08421 and a buy price of 1.08430.
export const START_PRICE = 1.084255;

const MAX_STEP = 0.00011;
// How strongly the price is pulled back to the start on each tick, so a long
// visit doesn't end on an unrealistic rate.
const PULL = 0.08;

/** Moves the price by one tick. `random` returns a number from 0 to 1. */
export function getNextPrice(price: number, random = Math.random) {
  const pull = (START_PRICE - price) * PULL;
  const step = (random() * 2 - 1) * MAX_STEP;

  return price + pull + step;
}
