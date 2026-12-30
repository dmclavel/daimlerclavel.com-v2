import { formatPrice } from './formatPrice.ts';
import { getQuote } from './getQuote.ts';
import { LANGUAGES } from './languages.ts';

/** Always in English, like the page around the quote. */
export function getPauseAnnouncement(price: number) {
  const { sell, buy } = getQuote(price);
  const sellText = formatPrice(sell, LANGUAGES.en).text;
  const buyText = formatPrice(buy, LANGUAGES.en).text;

  return `Paused. Sell ${sellText}, buy ${buyText}.`;
}
