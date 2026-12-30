import { formatPrice } from './formatPrice.ts';
import type { Locale } from './languages.ts';

interface PriceProps {
  price: number;
  locale: Locale;
}

export function Price({ price, locale }: PriceProps) {
  const { text, beforePips, pips, afterPips } = formatPrice(price, locale);

  return (
    <>
      {/* Split digits can be read out as three numbers, so screen readers get
          the whole price instead. */}
      <span
        aria-hidden="true"
        dir="ltr"
        className="inline-flex items-baseline text-price whitespace-nowrap tabular-nums"
      >
        {beforePips}
        <b className="mx-[0.04em] text-pips font-semibold">{pips}</b>
        {afterPips}
      </span>
      <span className="sr-only">{text}</span>
    </>
  );
}
