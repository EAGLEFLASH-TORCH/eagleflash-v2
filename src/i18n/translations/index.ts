import type { Language } from '../types';
import zh from './zh';
import en from './en';
import fr from './fr';
import es from './es';

export const translations: Record<Language, Record<string, string>> = {
  zh,
  en,
  fr,
  es,
};

export function getTranslation(lang: Language): Record<string, string> {
  return translations[lang] || translations.zh;
}

export { zh, en, fr, es };
