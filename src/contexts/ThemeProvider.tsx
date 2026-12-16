import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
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

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

/* Attribute writes are change-guarded so hydration never mutates what the
   pre-paint script already set (no MutationObserver-visible reset to light). */
function setAttributeIfChanged(el: Element, name: string, value: string): void {
  if (el.getAttribute(name) !== value) {
    el.setAttribute(name, value);
  }
}

function applyThemeAttributes(theme: Theme): void {
  const root = document.documentElement;
  const palette = theme === 'dark' ? 'cartridge' : 'overworld';

  setAttributeIfChanged(root, 'data-theme', theme);
  setAttributeIfChanged(root, 'data-palette', palette);

  // contains() guards avoid even no-op mutation records for redundant adds.
  if (theme === 'dark') {
    if (!root.classList.contains('dark')) root.classList.add('dark');
  } else if (root.classList.contains('dark')) {
    root.classList.remove('dark');
  }
  if (root.style.colorScheme !== theme) {
    root.style.colorScheme = theme;
  }

  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    setAttributeIfChanged(themeMeta, 'content', theme === 'dark' ? '#101320' : '#EEF6FC');
  }
}

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Always match SSR ('light') on first render so hydration markup is identical;
  // the mount layout effect below resolves the real theme before paint.
  const [theme, setTheme] = useState<Theme>('light');
  const appliedRef = useRef<Theme | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (appliedRef.current !== null) {
      if (appliedRef.current === theme) return;
      appliedRef.current = theme;
      applyThemeAttributes(theme);
      return;
    }
    // First run (mount / hydration): resolve once via the single source of
    // truth, never reset pre-painted attributes back to light.
    const resolved = getInitialTheme();
    appliedRef.current = resolved;
    if (resolved !== theme) {
      setTheme(resolved);
    }
    applyThemeAttributes(resolved);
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
