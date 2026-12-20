"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { doc, onSnapshot, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useCurrentUser } from "@/components/common/useCurrentUser";
import {
  DEFAULT_THEME_ID,
  getColorTheme,
  type ColorTheme,
} from "@/data/colorThemes";

export type ThemeMode = "light" | "dark";

export const THEME_STORAGE_KEY = "signlang-theme-mode";

/**
 * Runs before first paint so the palette is right on the very first frame.
 * Rendered as a plain <script> inside <head>: next/script as a direct child of
 * <html> lands outside <head>/<body> and triggers a hydration error.
 */
export const themeModeScript = `(function(){try{var m=localStorage.getItem("${THEME_STORAGE_KEY}");if(m!=="light"&&m!=="dark"){m=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";}document.documentElement.setAttribute("data-theme",m);}catch(e){}})();`;

type ThemeContextValue = {
  theme: ColorTheme;
  accent: string;
  mode: ThemeMode;
  resolvedMode: ThemeMode;
  toggleMode: () => void;
  setMode: (mode: ThemeMode) => void;
  setThemeId: (id: string) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { user } = useCurrentUser();

  // "light" on the server and on the first client render, so SSR and hydration
  // agree. The real preference is read in the mount effect below.
  const [mode, setModeState] = useState<ThemeMode>("light");
  const [themeId, setThemeIdState] = useState<string>(DEFAULT_THEME_ID);
  const [initialised, setInitialised] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);

    setModeState(
      stored === "light" || stored === "dark"
        ? stored
        : window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
    );

    setInitialised(true);
  }, []);

  // onSnapshot, not getDoc: saving a theme has to apply immediately, and the
  // provider sits in the root layout so navigation never remounts it.
  useEffect(() => {
    if (!user) return;

    const unsubscribe = onSnapshot(
      doc(db, "users", user.uid, "settings", "theme"),
      (snap) => {
        const data = snap.data();
        if (!data) return;

        if (data.mode === "light" || data.mode === "dark") {
          setModeState(data.mode);
        }

        if (typeof data.themeId === "string") {
          setThemeIdState(data.themeId);
        }
      },
      (error) => console.log(error)
    );

    return () => unsubscribe();
  }, [user]);

  // Skipped until the real preference has been read, otherwise the first pass
  // would briefly overwrite the pre-paint script's value with the "light"
  // placeholder that SSR had to render.
  useEffect(() => {
    if (!initialised) return;

    document.documentElement.setAttribute("data-theme", mode);
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  }, [mode, initialised]);

  const persist = useCallback(
    (patch: Record<string, string>) => {
      if (!user) return;

      setDoc(doc(db, "users", user.uid, "settings", "theme"), patch, {
        merge: true,
      }).catch((error) => console.log(error));
    },
    [user]
  );

  const setMode = useCallback(
    (next: ThemeMode) => {
      setModeState(next);
      persist({ mode: next });
    },
    [persist]
  );

  const setThemeId = useCallback(
    (next: string) => {
      setThemeIdState(next);
      persist({ themeId: next });
    },
    [persist]
  );

  const theme = getColorTheme(themeId);
  const accent = mode === "dark" ? theme.accentDark : theme.accent;

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      accent,
      mode,
      resolvedMode: mode,
      toggleMode: () => setMode(mode === "dark" ? "light" : "dark"),
      setMode,
      setThemeId,
    }),
    [theme, accent, mode, setMode, setThemeId]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div
        className="theme-root"
        style={
          { minHeight: "100vh", "--accent": accent } as React.CSSProperties
        }
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useAppTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useAppTheme must be used inside <ThemeProvider>");
  }

  return context;
}
