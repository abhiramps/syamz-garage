import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { ar } from './ar';
import { en } from './en';
import type { Direction, Language, TranslationDictionary } from './types';

interface LanguageContextValue {
  language: Language;
  dir: Direction;
  isRTL: boolean;
  t: TranslationDictionary;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const STORAGE_KEY = 'syamz-garage-lang';

const dictionaries: Record<Language, TranslationDictionary> = {
  en,
  ar,
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage access errors in restricted modes
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);

  const dir: Direction = language === 'ar' ? 'rtl' : 'ltr';
  const isRTL = dir === 'rtl';
  const t = dictionaries[language];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = dir;
    document.title = t.meta.pageTitle;
    const descriptionMeta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (descriptionMeta) {
      descriptionMeta.content = t.meta.metaDescription;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language, dir, t.meta.pageTitle, t.meta.metaDescription]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      dir,
      isRTL,
      t,
      setLanguage: (lang: Language) => setLanguageState(lang),
      toggleLanguage: () =>
        setLanguageState((prev) => (prev === 'en' ? 'ar' : 'en')),
    }),
    [language, dir, isRTL, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
