const SPREAD = 0.00009;

/** The visitor sells at the lower price and buys at the higher one. */
export function getQuote(price: number) {
  return { sell: price - SPREAD / 2, buy: price + SPREAD / 2 };
}
