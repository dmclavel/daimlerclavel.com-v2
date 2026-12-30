export const LANGUAGES = {
  en: 'en-US',
  it: 'it-IT',
  ja: 'ja-JP',
  ar: 'ar-EG',
} as const;

type Languages = typeof LANGUAGES;
export type Language = keyof Languages;
export type Locale = Languages[Language];
