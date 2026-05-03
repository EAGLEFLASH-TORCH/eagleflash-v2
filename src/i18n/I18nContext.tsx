import { createContext, useState, useCallback, useMemo, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Language, I18nContextType } from './types';
import { getTranslation } from './translations';

export const I18nContext = createContext<I18nContextType | null>(null);

function detectBrowserLanguage(): Language {
  if (typeof navigator === 'undefined') return 'zh';
  const navLang = navigator.language || (navigator as unknown as Record<string, string>).userLanguage || 'zh';
  if (navLang.startsWith('zh')) return 'zh';
  if (navLang.startsWith('en')) return 'en';
  if (navLang.startsWith('fr')) return 'fr';
  if (navLang.startsWith('es')) return 'es';
  return 'zh';
}

function getInitialLang(): Language {
  try {
    const stored = localStorage.getItem('eagleflash-lang') as Language | null;
    if (stored && ['zh', 'en', 'fr', 'es'].includes(stored)) return stored;
  } catch {
    // localStorage not available
  }
  return detectBrowserLanguage();
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(getInitialLang);

  const setLang = useCallback((newLang: Language) => {
    setLangState(newLang);
    try {
      localStorage.setItem('eagleflash-lang', newLang);
    } catch {
      // localStorage not available
    }
  }, []);

  // Sync across tabs
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === 'eagleflash-lang' && e.newValue) {
        const newLang = e.newValue as Language;
        if (['zh', 'en', 'fr', 'es'].includes(newLang)) {
          setLangState(newLang);
        }
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const t = useCallback(
    (key: string): string => {
      const dict = getTranslation(lang);
      return dict[key] ?? key;
    },
    [lang]
  );

  const value = useMemo<I18nContextType>(
    () => ({
      lang,
      setLang,
      t,
      dir: 'ltr',
    }),
    [lang, setLang, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
