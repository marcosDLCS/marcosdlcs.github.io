export const LOCALES = ['es', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'es';

export const LOCALE_META: Record<
  Locale,
  {
    htmlLang: string;
    ogLocale: string;
    schemaLang: string;
    shortLabel: string;
    nativeName: string;
  }
> = {
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    schemaLang: 'es-ES',
    shortLabel: 'ES',
    nativeName: 'Español',
  },
  en: {
    htmlLang: 'en',
    ogLocale: 'en_US',
    schemaLang: 'en-US',
    shortLabel: 'EN',
    nativeName: 'English',
  },
};
