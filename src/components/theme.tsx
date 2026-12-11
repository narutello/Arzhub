import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Droplets, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

export type Theme = "light" | "dark" | "glass";

const STORAGE_KEY = "arzhub-theme";

const ThemeContext = createContext<{
  theme: Theme;
  setTheme: (t: Theme) => void;
  cycle: () => void;
  ready: boolean;
} | null>(null);

function readTheme(): Theme {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "dark" || stored === "light" || stored === "glass") {
      return stored;
    }
  } catch {
    /* ignore */
  }
  return "light";
}

function applyToDom(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("dark", theme === "dark");
  root.classList.toggle("glass", theme === "glass");
  root.dataset.theme = theme;
}

const ORDER: Theme[] = ["light", "dark", "glass"];

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const next = readTheme();
    setThemeState(next);
    applyToDom(next);
    setReady(true);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    applyToDom(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
  }, []);

  const cycle = useCallback(() => {
    setThemeState((current) => {
      const i = ORDER.indexOf(current);
      const next = ORDER[(i + 1) % ORDER.length]!;
      applyToDom(next);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, cycle, ready }),
    [theme, setTheme, cycle, ready],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}

/** Safe read when provider may be missing (e.g. isolated story). */
export function useThemeOptional(): Theme {
  const ctx = useContext(ThemeContext);
  return ctx?.theme ?? "light";
}

const LABELS: Record<Theme, string> = {
  light: "حالت روشن",
  dark: "حالت تاریک",
  glass: "حالت شیشه‌ای",
};

export function ThemeToggle() {
  const { theme, cycle, ready } = useTheme();

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={LABELS[theme]}
      title={LABELS[theme]}
      onClick={cycle}
    >
      {!ready || theme === "light" ? (
        <Moon className="size-5" strokeWidth={1.75} />
      ) : theme === "dark" ? (
        <Droplets className="size-5" strokeWidth={1.75} />
      ) : (
        <Sun className="size-5" strokeWidth={1.75} />
      )}
    </Button>
  );
}
