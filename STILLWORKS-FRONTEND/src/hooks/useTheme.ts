import { useSyncExternalStore } from "react";

const THEME_KEY = "stillworks-theme";
const listeners = new Set<() => void>();

function getInitialTheme(): boolean {
  if (typeof window === "undefined") return true;
  const saved = localStorage.getItem(THEME_KEY);
  return saved ? saved === "dark" : true; // default dark
}

let currentIsDark = getInitialTheme();

function applyTheme(isDark: boolean) {
  if (typeof document !== "undefined") {
    document.documentElement.classList.toggle("dark", isDark);
  }
  if (typeof window !== "undefined") {
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");
  }
}

applyTheme(currentIsDark);

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return currentIsDark;
}

export function useTheme() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, () => true);

  const toggle = () => {
    currentIsDark = !currentIsDark;
    applyTheme(currentIsDark);
    listeners.forEach((listener) => listener());
  };

  return { isDark, toggle };
}
