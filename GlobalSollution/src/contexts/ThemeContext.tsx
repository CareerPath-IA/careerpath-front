import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Theme, ThemeMode } from '../types/theme';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  mode: ThemeMode;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const lightTheme: Theme = {
  mode: 'light',
  colors: {
    primary: '#FF6B35',
    secondary: '#004E89',
    accent: '#F7B801',
    background: '#FAFBFC',
    card: '#FFFFFF',
    text: '#2D3748',
    textSecondary: '#718096',
    border: '#E2E8F0'
  },
  fonts: {
    heading: 'Poppins, sans-serif',
    body: 'Inter, sans-serif'
  }
};

const darkTheme: Theme = {
  mode: 'dark',
  colors: {
    primary: '#FF6B35',
    secondary: '#004E89',
    accent: '#F7B801',
    background: '#0A0E27',
    card: '#1A1F3A',
    text: '#F1F5F9',
    textSecondary: '#CBD5E0',
    border: '#2D3748'
  },
  fonts: {
    heading: 'Poppins, sans-serif',
    body: 'Inter, sans-serif'
  }
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [mode, setMode] = useState<ThemeMode>(() => {
    const saved = localStorage.getItem('theme');
    return (saved as ThemeMode) || 'light';
  });

  const [theme, setTheme] = useState<Theme>(mode === 'light' ? lightTheme : darkTheme);

  useEffect(() => {
    setTheme(mode === 'light' ? lightTheme : darkTheme);
    localStorage.setItem('theme', mode);
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  const toggleTheme = () => {
    setMode(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, mode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
};

