import type { Locale } from './languages.ts';

const PRICE_DECIMALS = 5;

/**
 * Formats a price and splits it for display. FX traders watch the pips, the
 * third and fourth decimals, so those are shown larger than the rest.
 */
export function formatPrice(price: number, locale: Locale) {
  const text = new Intl.NumberFormat(locale, {
    minimumFractionDigits: PRICE_DECIMALS,
    maximumFractionDigits: PRICE_DECIMALS,
  }).format(price);

  // The price always ends in five decimals, so the pips sit just before the
  // last digit in every language here.
  return {
    text,
    beforePips: text.slice(0, -3),
    pips: text.slice(-3, -1),
    afterPips: text.slice(-1),
  };
}
