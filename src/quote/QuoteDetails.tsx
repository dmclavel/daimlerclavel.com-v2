import { formatAmount } from './formatAmount.ts';
import { getQuote } from './getQuote.ts';
import type { Language } from './languages.ts';
import { LANGUAGES } from './languages.ts';
import { Price } from './Price.tsx';
import { PriceChart } from './PriceChart.tsx';
import { QUOTE_LABELS } from './quoteLabels.ts';

const AMOUNT_IN_EUROS = 1_250_000;

interface QuoteDetailsProps {
  language: Language;
  price: number;
  history: number[];
  settles: string;
}

export function QuoteDetails({
  language,
  price,
  history,
  settles,
}: QuoteDetailsProps) {
  const locale = LANGUAGES[language];
  const labels = QUOTE_LABELS[language];
  const { sell, buy } = getQuote(price);

  return (
    <div lang={language} dir={labels.direction}>
      <dl className="mt-5.5 grid grid-cols-2 gap-4">
        <div>
          <dt className="text-small">{labels.sell}</dt>
          <dd>
            <Price price={sell} locale={locale} />
          </dd>
        </div>
        <div className="border-s ps-side">
          <dt className="text-small">{labels.buy}</dt>
          <dd>
            <Price price={buy} locale={locale} />
          </dd>
        </div>
      </dl>
      <PriceChart history={history} />
      <dl className="grid grid-cols-2 gap-4">
        <div>
          <dt className="text-small">{labels.amount}</dt>
          <dd className="font-semibold tabular-nums">
            {formatAmount(AMOUNT_IN_EUROS, locale)}
          </dd>
        </div>
        <div className="ps-side">
          <dt className="text-small">{labels.settles}</dt>
          <dd className="font-semibold tabular-nums">{settles}</dd>
        </div>
      </dl>
    </div>
  );
}
