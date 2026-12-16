import React, { useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { ThemeContext } from './ThemeContext';

type Theme = 'light' | 'dark';

/* Reading storage can throw in private modes or when a policy blocks it. */
function readStoredTheme(): string | null {
  try {
    return window.localStorage.getItem('theme');
  } catch {
    return null;
  }
}

function storeTheme(theme: Theme): void {
  try {
    window.localStorage.setItem('theme', theme);
  } catch {
    // The palette still switches in memory when storage is unavailable.
  }
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light';

  const urlPalette = new URLSearchParams(window.location.search).get('palette');
  if (urlPalette === 'cartridge') return 'dark';
  if (urlPalette === 'overworld') return 'light';

  const savedTheme = readStoredTheme();
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme;
  }

  if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const palette = theme === 'dark' ? 'cartridge' : 'overworld';

    root.setAttribute('data-theme', theme);
    root.setAttribute('data-palette', palette);

    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#101320' : '#EEF6FC');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const nextTheme: Theme = prevTheme === 'light' ? 'dark' : 'light';
      storeTheme(nextTheme);
      return nextTheme;
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};
