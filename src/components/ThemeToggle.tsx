import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/useTheme';
import { useLanguage } from '../contexts/useLanguage';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-pressed={isDark}
      aria-label={isDark ? t.themeToLight : t.themeToDark}
      title={isDark ? t.themeToLightTitle : t.themeToDarkTitle}
    >
      {isDark ? (
        <Sun size={16} strokeWidth={2.25} aria-hidden="true" />
      ) : (
        <Moon size={16} strokeWidth={2.25} aria-hidden="true" />
      )}
    </button>
  );
};

export default ThemeToggle;
