import type { Locale } from './languages.ts';

export function formatAmount(euros: number, locale: Locale) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(euros);
}
