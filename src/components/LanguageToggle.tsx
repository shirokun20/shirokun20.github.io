import React from 'react';
import { useLanguage } from '../contexts/useLanguage';
import type { Language } from '../i18n/copy';

const OPTIONS: ReadonlyArray<{ value: Language; short: string; fullKey: 'langEn' | 'langId' }> = [
  { value: 'en', short: 'EN', fullKey: 'langEn' },
  { value: 'id', short: 'ID', fullKey: 'langId' },
];

const LanguageToggle: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="lang-toggle" role="group" aria-label={t.langLabel}>
      {OPTIONS.map((option) => (
        <button
          key={option.value}
          type="button"
          className="lang-toggle-btn"
          aria-pressed={language === option.value}
          title={t[option.fullKey]}
          aria-label={t[option.fullKey]}
          onClick={() => setLanguage(option.value)}
        >
          {option.short}
        </button>
      ))}
    </div>
  );
};

export default LanguageToggle;
