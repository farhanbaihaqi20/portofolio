import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'paper' | 'charcoal';

const STORAGE_KEY = 'fb_theme';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'charcoal';
  const attr = document.documentElement.getAttribute('data-theme');
  if (attr === 'paper' || attr === 'charcoal') return attr;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'paper' || saved === 'charcoal') return saved;
  } catch {
    // ignore storage errors
  }
  return 'charcoal';
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'charcoal' ? 'paper' : 'charcoal'));
  }, []);

  return { theme, setTheme, toggleTheme };
}
