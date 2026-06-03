export const locales = ['en', 'pl', 'ru', 'am'] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = 'en';

export const localeNames: Record<Locale, string> = {
  en: 'English',
  pl: 'Polski',
  ru: 'Русский',
  am: 'Հայdelays',
};

export const localeFlags: Record<Locale, string> = {
  en: '🇬🇧',
  pl: '🇵🇱',
  ru: '🇷🇺',
  am: '🇦🇲',
};
