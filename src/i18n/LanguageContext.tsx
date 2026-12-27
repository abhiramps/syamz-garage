import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  isArabicPath,
  localizePath as localizeRoutePath,
} from '../data/seoRoutes';
import { ar } from './ar';
import { en } from './en';
import type { Direction, Language, TranslationDictionary } from './types';

interface LanguageContextValue {
  language: Language;
  dir: Direction;
  isRTL: boolean;
  t: TranslationDictionary;
  localizePath: (path: string) => string;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const STORAGE_KEY = 'syamz-garage-lang';

const dictionaries: Record<Language, TranslationDictionary> = {
  en,
  ar,
};

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();

  const language: Language = isArabicPath(location.pathname) ? 'ar' : 'en';
  const dir: Direction = language === 'ar' ? 'rtl' : 'ltr';
  const isRTL = dir === 'rtl';
  const t = dictionaries[language];

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access errors
    }
  }, [language, dir]);

  const setLanguage = useCallback(
    (nextLang: Language) => {
      if (nextLang === language) return;
      const target = localizeRoutePath(
        `${location.pathname}${location.hash}`,
        nextLang,
      );
      navigate(target);
    },
    [language, location.pathname, location.hash, navigate],
  );

  const toggleLanguage = useCallback(() => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  }, [language, setLanguage]);

  const localizePath = useCallback(
    (rawPath: string) => localizeRoutePath(rawPath, language),
    [language],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      dir,
      isRTL,
      t,
      localizePath,
      setLanguage,
      toggleLanguage,
    }),
    [language, dir, isRTL, t, localizePath, setLanguage, toggleLanguage],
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
