/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';

const ThemeContext = createContext(null);

const DEFAULT_SETTINGS = {
  theme: 'system',
  accent: 'lavender',
  fontSize: 'default',
  layout: 'comfortable',
  projectView: 'grid'
};

const VALID_SETTINGS = {
  theme: ['light', 'dark', 'system'],
  accent: ['lavender', 'mauve', 'sage', 'rose', 'blue'],
  fontSize: ['small', 'default', 'large'],
  layout: ['compact', 'comfortable'],
  projectView: ['grid', 'list']
};

const STORAGE_KEYS = {
  theme: 'theme',
  accent: 'accent',
  fontSize: 'fontSize',
  layout: 'layout',
  projectView: 'projectView'
};

function readSetting(key) {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEYS[key]);
    return VALID_SETTINGS[key].includes(storedValue)
      ? storedValue
      : DEFAULT_SETTINGS[key];
  } catch {
    return DEFAULT_SETTINGS[key];
  }
}

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useState(() => ({
    theme: readSetting('theme'),
    accent: readSetting('accent'),
    fontSize: readSetting('fontSize'),
    layout: readSetting('layout'),
    projectView: readSetting('projectView')
  }));

  const updateSetting = useCallback((key, value) => {
    if (!VALID_SETTINGS[key]?.includes(value)) return;
    setSettings((current) => ({ ...current, [key]: value }));
  }, []);

  const resetSettings = useCallback(() => {
    setSettings({ ...DEFAULT_SETTINGS });
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const resolvedTheme = settings.theme === 'system'
        ? (media.matches ? 'dark' : 'light')
        : settings.theme;

      root.dataset.theme = resolvedTheme;
      root.dataset.themePreference = settings.theme;
      root.style.colorScheme = resolvedTheme;
    };

    applyTheme();
    media.addEventListener('change', applyTheme);
    return () => media.removeEventListener('change', applyTheme);
  }, [settings.theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.accent = settings.accent;
    root.dataset.fontSize = settings.fontSize;
    root.dataset.layout = settings.layout;
    root.dataset.projectView = settings.projectView;
  }, [settings]);

  useEffect(() => {
    try {
      Object.entries(settings).forEach(([key, value]) => {
        window.localStorage.setItem(STORAGE_KEYS[key], value);
      });
    } catch {
      // Settings still work for the current session if storage is unavailable.
    }
  }, [settings]);

  useEffect(() => {
    function syncSettings(event) {
      const entry = Object.entries(STORAGE_KEYS).find(([, storageKey]) => storageKey === event.key);
      if (!entry) return;
      const [key] = entry;
      if (event.newValue === null) {
        updateSetting(key, DEFAULT_SETTINGS[key]);
      } else if (VALID_SETTINGS[key].includes(event.newValue)) {
        updateSetting(key, event.newValue);
      }
    }

    window.addEventListener('storage', syncSettings);
    return () => window.removeEventListener('storage', syncSettings);
  }, [updateSetting]);

  const value = useMemo(() => ({
    ...settings,
    setTheme: (value) => updateSetting('theme', value),
    setAccent: (value) => updateSetting('accent', value),
    setFontSize: (value) => updateSetting('fontSize', value),
    setLayout: (value) => updateSetting('layout', value),
    setProjectView: (value) => updateSetting('projectView', value),
    resetSettings
  }), [settings, updateSetting, resetSettings]);

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used inside a ThemeProvider.');
  }
  return context;
}
