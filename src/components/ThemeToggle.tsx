import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../contexts/useTheme';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle-btn"
      aria-pressed={isDark}
      aria-label={
        isDark
          ? 'Switch to Sunlit Overworld (light) palette'
          : 'Switch to Midnight Cartridge (dark) palette'
      }
      title={isDark ? 'Sunlit Overworld (Light)' : 'Midnight Cartridge (Dark)'}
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
