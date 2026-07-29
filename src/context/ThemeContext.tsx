import React, { createContext, useContext, useState, useEffect } from 'react';

export type ThemeId = 'cyber-dark' | 'matrix-terminal' | 'enterprise-light';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  subtitle: string;
  badge: string;
  previewBg: string;
  previewAccent: string;
  previewText: string;
  description: string;
}

export const THEMES: ThemeOption[] = [
  {
    id: 'cyber-dark',
    name: 'Cyber Dark',
    subtitle: 'Default Midnight',
    badge: 'Cyberpunk',
    previewBg: '#080c14',
    previewAccent: '#00d4ff',
    previewText: '#e2eaf8',
    description: 'Deep midnight canvas with glowing cyan and emerald accents.',
  },
  {
    id: 'matrix-terminal',
    name: 'Matrix Terminal',
    subtitle: 'Phosphor Green',
    badge: 'Monospace',
    previewBg: '#000000',
    previewAccent: '#00ff66',
    previewText: '#00ff66',
    description: 'High-contrast pitch-black background with phosphor green text & retro aesthetics.',
  },
  {
    id: 'enterprise-light',
    name: 'Enterprise Light',
    subtitle: 'Daytime Clean',
    badge: 'Light Slate',
    previewBg: '#f8fafc',
    previewAccent: '#2563eb',
    previewText: '#0f172a',
    description: 'Clean slate canvas with indigo & electric blue accents, ideal for daytime reading.',
  }
];

interface ThemeContextType {
  theme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  themeOption: ThemeOption;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('wireshark_playbook_theme');
    if (saved === 'cyber-dark' || saved === 'matrix-terminal' || saved === 'enterprise-light') {
      return saved;
    }
    return 'cyber-dark';
  });

  const setTheme = (newTheme: ThemeId) => {
    setThemeState(newTheme);
    localStorage.setItem('wireshark_playbook_theme', newTheme);
  };

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('theme-cyber-dark', 'theme-matrix-terminal', 'theme-enterprise-light');
    root.classList.add(`theme-${theme}`);
    root.setAttribute('data-theme', theme);
  }, [theme]);

  const themeOption = THEMES.find(t => t.id === theme) || THEMES[0];

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themeOption }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
