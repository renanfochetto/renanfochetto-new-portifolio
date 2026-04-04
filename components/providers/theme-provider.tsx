"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";

type Theme = "light" | "dark" | "system";
type ThemeMode = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: ThemeMode;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "dark",
  setTheme: () => {},
  resolvedTheme: "dark",
});

export function useTheme() {
  return useContext(ThemeContext);
}

export function getSystemTheme() {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function resolveDefaultTheme(theme: Theme) {
  if (theme === "system") return getSystemTheme();
  return theme;
}

interface ThemeProviderProps {
  children: ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "rf-theme",
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return resolveDefaultTheme(defaultTheme);

    try {
      const stored = localStorage.getItem(storageKey) as Theme | null;
      return stored === "light" || stored === "dark" ? stored : resolveDefaultTheme(defaultTheme);
    } catch {
      return resolveDefaultTheme(defaultTheme);
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const setTheme = useCallback(
    (newTheme: Theme) => {
      const resolved = resolveDefaultTheme(newTheme);
      setThemeState(resolved);
      try {
        localStorage.setItem(storageKey, newTheme);
      } catch {
        // Ignore storage write failures (private mode, blocked storage, etc.)
      }
      document.documentElement.classList.toggle("dark", resolved === "dark");
    },
    [storageKey]
  );

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        resolvedTheme: resolveDefaultTheme(theme) as ThemeMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}
