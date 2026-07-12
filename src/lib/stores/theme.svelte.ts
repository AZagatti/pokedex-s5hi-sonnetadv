import { browser } from "$app/environment";

const STORAGE_KEY = "pokedex-theme";
type Theme = "light" | "dark";

const getInitialTheme = (): Theme => {
  if (!browser) {
    return "light";
  }
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === "light" || stored === "dark") {
    return stored;
  }
  return globalThis.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

class ThemeStore {
  current = $state<Theme>(getInitialTheme());

  constructor() {
    if (browser) {
      $effect.root(() => {
        $effect(() => {
          document.documentElement.dataset.theme = this.current;
          localStorage.setItem(STORAGE_KEY, this.current);
        });
      });
    }
  }

  toggle() {
    this.current = this.current === "dark" ? "light" : "dark";
  }
}

export const themeStore = new ThemeStore();
