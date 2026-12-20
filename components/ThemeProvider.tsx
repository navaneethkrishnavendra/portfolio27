"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type Theme = "light" | "dark" | "blueprint";

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
  setTheme: (t: Theme) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  toggleTheme: () => {},
  setTheme: () => {},
});

const CYCLE_ORDER: Theme[] = ["light", "dark", "blueprint"];

function applyThemeClasses(t: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", t === "dark" || t === "blueprint");
  root.classList.toggle("blueprint", t === "blueprint");
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("vnk-theme") as Theme | null;
      if (saved === "dark" || saved === "light" || saved === "blueprint") {
        setThemeState(saved);
        applyThemeClasses(saved);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    applyThemeClasses(t);
    try {
      localStorage.setItem("vnk-theme", t);
    } catch {
      // ignore storage errors
    }
  };

  const toggleTheme = () => {
    const next = CYCLE_ORDER[(CYCLE_ORDER.indexOf(theme) + 1) % CYCLE_ORDER.length];
    setTheme(next);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
