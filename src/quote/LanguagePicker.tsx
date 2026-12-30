import type { Language } from './languages.ts';

const OPTIONS: { language: Language; name: string }[] = [
  { language: 'en', name: 'English' },
  { language: 'it', name: 'Italiano' },
  { language: 'ja', name: '日本語' },
  { language: 'ar', name: 'العربية' },
];

interface LanguagePickerProps {
  selected: Language;
  onSelect: (language: Language) => void;
}

export function LanguagePicker({ selected, onSelect }: LanguagePickerProps) {
  return (
    <fieldset className="flex min-w-0 flex-wrap gap-x-4.5">
      <legend className="sr-only">Quote language</legend>
      {OPTIONS.map(({ language, name }) => (
        <label
          key={language}
          lang={language}
          className="inline-flex min-h-11 cursor-pointer items-center gap-2"
        >
          <input
            type="radio"
            name="quote-language"
            checked={language === selected}
            onChange={() => onSelect(language)}
            className="size-4.5 accent-ticket-control scheme-light focus-visible:outline-accent"
          />
          {name}
        </label>
      ))}
    </fieldset>
  );
}
