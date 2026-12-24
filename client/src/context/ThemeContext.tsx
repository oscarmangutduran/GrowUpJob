import React, { createContext, useContext, useEffect, useState } from 'react';
import { Platform } from 'react-native';

export type ThemeMode = 'light' | 'dark';

const LOCAL_THEME_KEY = 'growupjob_theme';

export interface ThemeColors {
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  borderLight: string;
  text: string;
  textSecondary: string;
  textMuted: string;
  pillBg: string;
  inputBg: string;
}

const LIGHT_COLORS: ThemeColors = {
  bg: '#f8fafc',
  surface: '#ffffff',
  surfaceAlt: '#f8fafc',
  border: '#e2e8f0',
  borderLight: '#f1f5f9',
  text: '#0f172a',
  textSecondary: '#475569',
  textMuted: '#64748b',
  pillBg: '#f1f5f9',
  inputBg: '#f8fafc',
};

const DARK_COLORS: ThemeColors = {
  bg: '#090e1a',
  surface: '#111827',
  surfaceAlt: '#1a2336',
  border: '#1f2937',
  borderLight: '#1e293b',
  text: '#f8fafc',
  textSecondary: '#cbd5e1',
  textMuted: '#94a3b8',
  pillBg: '#1e293b',
  inputBg: '#1a2336',
};

interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  colors: ThemeColors;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: 'light',
  isDark: false,
  colors: LIGHT_COLORS,
  toggleTheme: () => {},
  setTheme: () => {},
});

function getInitialTheme(): ThemeMode {
  if (Platform.OS === 'web' && typeof localStorage !== 'undefined') {
    const saved = localStorage.getItem(LOCAL_THEME_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  }
  return 'light';
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => getInitialTheme());

  const isDark = theme === 'dark';
  const colors = isDark ? DARK_COLORS : LIGHT_COLORS;

  useEffect(() => {
    if (Platform.OS === 'web') {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(LOCAL_THEME_KEY, theme);
      }
      if (typeof document !== 'undefined') {
        document.documentElement.style.backgroundColor = colors.bg;
        document.body.style.backgroundColor = colors.bg;
        document.documentElement.setAttribute('data-theme', theme);
      }
    }
  }, [theme, colors.bg]);

  const setTheme = (mode: ThemeMode) => setThemeState(mode);
  const toggleTheme = () => setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, isDark, colors, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
