import { useState } from 'react';

import { formatDate } from './formatDate.ts';
import { getPauseAnnouncement } from './getPauseAnnouncement.ts';
import { getSettlementDate } from './getSettlementDate.ts';
import { LanguagePicker } from './LanguagePicker.tsx';
import type { Language } from './languages.ts';
import { LANGUAGES } from './languages.ts';
import { PauseControl } from './PauseControl.tsx';
import { QuoteDetails } from './QuoteDetails.tsx';
import { useLivePrices } from './useLivePrices.ts';

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function LiveQuote() {
  const [language, setLanguage] = useState<Language>('en');
  const [isRunning, setIsRunning] = useState(() => !prefersReducedMotion());
  const [announcement, setAnnouncement] = useState('');
  const [settlementDate] = useState(() => getSettlementDate(new Date()));
  const { history, price } = useLivePrices(isRunning);

  const handleToggle = () => {
    setAnnouncement(isRunning ? getPauseAnnouncement(price) : '');
    setIsRunning(!isRunning);
  };

  return (
    <>
      <QuoteDetails
        language={language}
        price={price}
        history={history}
        settles={formatDate(settlementDate, LANGUAGES[language])}
      />
      <div className="mt-5.5 flex flex-wrap items-center justify-between gap-x-5 gap-y-3 border-t pt-4.5">
        <LanguagePicker selected={language} onSelect={setLanguage} />
        <PauseControl
          isRunning={isRunning}
          announcement={announcement}
          onToggle={handleToggle}
        />
      </div>
    </>
  );
}
