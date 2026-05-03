export type Language = 'zh' | 'en' | 'fr' | 'es';

export interface I18nContextType {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: string) => string | Record<string, string>;
  dir: 'ltr';
}

export const LANGUAGE_NAMES: Record<Language, string> = {
  zh: '\u4e2d\u6587',
  en: 'English',
  fr: 'Fran\u00e7ais',
  es: 'Espa\u00f1ol',
};

export const LANGUAGE_FLAGS: Record<Language, string> = {
  zh: '\ud83c\udde8\ud83c\uddf3',
  en: '\ud83c\uddec\ud83c\udde7',
  fr: '\ud83c\uddeb\ud83c\uddf7',
  es: '\ud83c\uddea\ud83c\uddf8',
};
