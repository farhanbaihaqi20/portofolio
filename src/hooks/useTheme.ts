import { useCallback, useEffect, useState } from 'react';

export type ThemeMode = 'charcoal' | 'dimmed' | 'paper';

export const THEME_ORDER: ThemeMode[] = ['charcoal', 'dimmed', 'paper'];

export const THEME_LABELS: Record<ThemeMode, { name: string; short: string }> = {
  charcoal: { name: 'Obsidian', short: 'obs' },
  dimmed: { name: 'Dimmed', short: 'dim' },
  paper: { name: 'Paper', short: 'pap' },
};

const STORAGE_KEY = 'fb_theme';

function isValidTheme(value: string | null): value is ThemeMode {
  return value === 'charcoal' || value === 'dimmed' || value === 'paper';
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'charcoal';
  const attr = document.documentElement.getAttribute('data-theme');
  if (isValidTheme(attr)) return attr;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (isValidTheme(saved)) return saved;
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
    setTheme((prev) => {
      const idx = THEME_ORDER.indexOf(prev);
      return THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    });
  }, []);

  return { theme, setTheme, toggleTheme };
}
