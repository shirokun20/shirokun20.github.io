import React, { useEffect, useLayoutEffect, useState } from 'react';
import type { ReactNode } from 'react';
import { LanguageContext } from './LanguageContext';
import { STRINGS, isLanguage } from '../i18n/copy';
import type { Language } from '../i18n/copy';

const STORAGE_KEY = 'portfolio-language';

/* Reading storage can throw in private modes or when a policy blocks it. */
function readStoredLanguage(): Language | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLanguage(stored) ? stored : null;
  } catch {
    return null;
  }
}

function storeLanguage(language: Language): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // The language still switches in memory when storage is unavailable.
  }
}

function applyLanguageAttributes(language: Language): void {
  const strings = STRINGS[language];
  document.documentElement.lang = language;
  if (document.title !== strings.docTitle) {
    document.title = strings.docTitle;
  }
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta && descriptionMeta.getAttribute('content') !== strings.docDescription) {
    descriptionMeta.setAttribute('content', strings.docDescription);
  }
}

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Always match SSR ('en') on first render so hydration markup is identical;
  // the mount layout effect below applies the stored language before paint.
  const [language, setLanguageState] = useState<Language>('en');

  useIsomorphicLayoutEffect(() => {
    const stored = typeof window === 'undefined' ? null : readStoredLanguage();
    const resolved: Language = stored ?? 'en';
    if (resolved !== language) {
      setLanguageState(resolved);
    }
    applyLanguageAttributes(resolved);
  }, [language]);

  const setLanguage = (next: Language) => {
    storeLanguage(next);
    setLanguageState(next);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: STRINGS[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};
