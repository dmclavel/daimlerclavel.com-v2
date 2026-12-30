import type { Language } from './languages.ts';

interface QuoteLabels {
  direction: 'ltr' | 'rtl';
  sell: string;
  buy: string;
  amount: string;
  settles: string;
}

// The Japanese and Arabic labels haven't been checked by a native speaker.
export const QUOTE_LABELS: Record<Language, QuoteLabels> = {
  en: {
    direction: 'ltr',
    sell: 'Sell',
    buy: 'Buy',
    amount: 'Amount',
    settles: 'Settles',
  },
  it: {
    direction: 'ltr',
    sell: 'Vendi',
    buy: 'Compra',
    amount: 'Importo',
    settles: 'Regolamento',
  },
  ja: {
    direction: 'ltr',
    sell: '売',
    buy: '買',
    amount: '金額',
    settles: '受渡日',
  },
  ar: {
    direction: 'rtl',
    sell: 'بيع',
    buy: 'شراء',
    amount: 'المبلغ',
    settles: 'تاريخ التسوية',
  },
};
