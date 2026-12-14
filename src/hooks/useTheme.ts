import { useCallback, useEffect, useState } from 'react';
import type { ThemeMode } from '@/types/portfolio';
import { safeThemeStorage } from '@/utils/security';

function resolveInitialTheme(): ThemeMode {
  const stored = safeThemeStorage.read();
  if (stored) {
    return stored;
  }
  // Preserves original AppContext default: dark mode by default
  return 'dark';
}

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(resolveInitialTheme);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    root.style.colorScheme = theme;
    safeThemeStorage.write(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setSpecificTheme = useCallback((nextTheme: ThemeMode) => {
    setTheme(nextTheme);
  }, []);

  return { theme, toggleTheme, setSpecificTheme };
}
