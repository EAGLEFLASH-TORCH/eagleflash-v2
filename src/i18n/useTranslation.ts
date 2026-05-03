import { useContext, useMemo } from 'react';
import { I18nContext } from './I18nContext';
import type { I18nContextType } from './types';

export function useTranslation(): I18nContextType {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used within an I18nProvider');
  }
  return context;
}

export function useT(): { t: I18nContextType['t']; lang: Language } {
  const { t, lang } = useTranslation();
  return useMemo(() => ({ t, lang }), [t, lang]);
}

import type { Language } from './types';
export type { Language };
