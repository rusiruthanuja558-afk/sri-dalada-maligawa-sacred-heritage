import { useState, useEffect, useCallback } from 'react';
import { resolveInitialLanguage, type Language } from '../utils/heritageLogic';

const STORAGE_KEY = 'rixora_dalada_lang';

export function useLanguage() {
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window === 'undefined') return 'en';
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return resolveInitialLanguage(stored, window.location.search);
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
      document.documentElement.lang = language === 'si' ? 'si' : 'en';
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'en' ? 'si' : 'en'));
  }, []);

  return { language, setLanguage, toggleLanguage };
}
