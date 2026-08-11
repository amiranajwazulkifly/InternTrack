import { useEffect, useMemo, useState, type ReactNode } from "react";

import { ThemeContext, type Theme } from "./themeContext";

const STORAGE_KEY = "interntrack-theme";

const getInitialTheme = (): Theme =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";

const updateBrowserThemeColor = (theme: Theme) => {
  document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute(
    "content",
    theme === "dark" ? "#09090b" : "#fff8fb",
  );
};

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>(getInitialTheme);

  const setTheme = (nextTheme: Theme) => {
    localStorage.setItem(STORAGE_KEY, nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
    document.documentElement.dataset.theme = nextTheme;
    document.documentElement.style.colorScheme = nextTheme;
    updateBrowserThemeColor(nextTheme);
    setThemeState(nextTheme);
  };

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");

    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      if (localStorage.getItem(STORAGE_KEY)) {
        return;
      }

      const nextTheme = event.matches ? "dark" : "light";
      document.documentElement.classList.toggle(
        "dark",
        nextTheme === "dark",
      );
      document.documentElement.dataset.theme = nextTheme;
      document.documentElement.style.colorScheme = nextTheme;
      updateBrowserThemeColor(nextTheme);
      setThemeState(nextTheme);
    };

    media.addEventListener("change", handleSystemThemeChange);
    return () => media.removeEventListener("change", handleSystemThemeChange);
  }, []);

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      toggleTheme: () => setTheme(theme === "light" ? "dark" : "light"),
    }),
    [theme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export default ThemeProvider;
