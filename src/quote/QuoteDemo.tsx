import { START_PRICE } from './getNextPrice.ts';
import { LiveQuote } from './LiveQuote.tsx';
import { QuoteDetails } from './QuoteDetails.tsx';
import { useIsHydrated } from './useIsHydrated.ts';

export function QuoteDemo() {
  const isHydrated = useIsHydrated();

  return (
    <section
      aria-labelledby="pair"
      className="bg-ticket p-ticket text-ticket-ink shadow-ticket"
    >
      <h2 id="pair" className="text-ticket-title font-semibold">
        EUR/USD
      </h2>
      {isHydrated ? (
        <LiveQuote />
      ) : (
        <QuoteDetails
          language="en"
          price={START_PRICE}
          history={[]}
          settles="In two business days"
        />
      )}
      <p className="mt-3.5 max-w-[46em] text-small/normal">
        Simulated prices. Change the language and the numbers, date and reading
        direction follow. Screen readers hear a price when you pause, not on
        every tick.
      </p>
    </section>
  );
}
