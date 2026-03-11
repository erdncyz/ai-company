import { createContext, useContext, type ReactNode } from "react";

type Theme = "light";

interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  theme: "light",
  setTheme: () => { },
  toggleTheme: () => { },
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  // Enforce Light Theme completely as requested
  if (typeof document !== "undefined") {
    document.documentElement.classList.remove("dark");
    document.documentElement.style.colorScheme = "light";
  }

  return (
    <ThemeContext.Provider value={{ theme: "light", setTheme: () => { }, toggleTheme: () => { } }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
