import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { en, type Dict } from './en';
import { fr } from './fr';
import type { Lang, Localized, LocalizedList, Text } from '../lib/types';

const dictionaries: Record<Lang, Dict> = { en, fr };

type LangContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  /** UI dictionary for the active language. */
  t: Dict;
  /** Resolves a bilingual value (or a language-neutral string). */
  l: (value: Text) => string;
  /** Resolves a bilingual list. */
  ll: (value: LocalizedList) => string[];
};

const LangContext = createContext<LangContextValue | null>(null);

function initialLang(): Lang {
  const htmlLang = document.documentElement.lang;
  return htmlLang === 'fr' ? 'fr' : 'en'; // English is the default
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    // document.title is set per page in App.tsx
    document.querySelector('meta[name="description"]')?.setAttribute('content', dictionaries[lang].meta.description);
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const toggleLang = useCallback(() => setLang((v) => (v === 'en' ? 'fr' : 'en')), []);

  const value = useMemo<LangContextValue>(
    () => ({
      lang,
      setLang,
      toggleLang,
      t: dictionaries[lang],
      l: (v: Text) => (typeof v === 'string' ? v : (v as Localized)[lang]),
      ll: (v: LocalizedList) => v[lang],
    }),
    [lang, toggleLang],
  );

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang(): LangContextValue {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
}
