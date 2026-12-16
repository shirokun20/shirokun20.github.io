import { createContext } from 'react';
import type { Language } from '../i18n/copy';
import type { Strings } from '../i18n/copy';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Strings;
}

export const LanguageContext = createContext<LanguageContextType | undefined>(undefined);
