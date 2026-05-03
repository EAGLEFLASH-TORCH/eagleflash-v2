import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Globe, Check } from 'lucide-react';
import { useTranslation } from '../i18n/useTranslation';
import type { Language } from '../i18n/types';
import { LANGUAGE_NAMES, LANGUAGE_FLAGS } from '../i18n/types';

const languages: Language[] = ['zh', 'en', 'fr', 'es'];

export default function LanguageSwitcher() {
  const { lang, setLang } = useTranslation();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = useCallback(
    (l: Language) => {
      setLang(l);
      setOpen(false);
    },
    [setLang]
  );

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-[#A09A92] hover:text-[#F5F0EB] transition-colors duration-300 p-1.5"
        aria-label="Select language"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Globe size={18} />
        <span className="font-inter text-[12px] uppercase tracking-wide hidden sm:inline">
          {lang}
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-[150]"
              onClick={() => setOpen(false)}
            />
            {/* Dropdown */}
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.96 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }}
              className="absolute right-0 top-full mt-2 z-[200] w-[180px] bg-[#1A1A1D] border border-[#2A2A2D] rounded-sm shadow-[0_8px_32px_rgba(0,0,0,0.5)] overflow-hidden"
              role="listbox"
              aria-label="Language selection"
            >
              {languages.map((l) => (
                <button
                  key={l}
                  onClick={() => handleSelect(l)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left font-inter text-[13px] transition-all duration-200 ${
                    lang === l
                      ? 'text-[#FFD275] bg-[#FFD275]/10'
                      : 'text-[#F5F0EB] hover:bg-[#FFD275]/5 hover:text-[#FFD275]'
                  }`}
                  role="option"
                  aria-selected={lang === l}
                >
                  <span className="text-[16px] shrink-0">{LANGUAGE_FLAGS[l]}</span>
                  <span className="flex-1">{LANGUAGE_NAMES[l]}</span>
                  {lang === l && (
                    <Check size={14} className="text-[#FFD275] shrink-0" />
                  )}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
