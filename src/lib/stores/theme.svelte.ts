const STORAGE_KEY = "pokedex-theme";

export type Theme = "dark" | "light";

// The inline script in app.html already resolves the theme (localStorage or
// prefers-color-scheme) and applies the `dark` class before hydration, so we
// just read that back instead of recomputing it — recomputing here would run
// after first paint and cause the toggle icon to flash on load.
const readAppliedTheme = (): Theme =>
  document.documentElement.classList.contains("dark") ? "dark" : "light";

const writeStorage = (key: string, value: string): void => {
  try {
    localStorage.setItem(key, value);
  } catch {
    // storage unavailable (private mode, disabled cookies, etc.) — no-op
  }
};

class ThemeStore {
  current = $state<Theme>("light");

  constructor() {
    if (typeof document !== "undefined") {
      this.current = readAppliedTheme();
    }
  }

  toggle(): void {
    this.current = this.current === "light" ? "dark" : "light";
    this.apply();
  }

  private apply(): void {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle(
        "dark",
        this.current === "dark"
      );
    }
    writeStorage(STORAGE_KEY, this.current);
  }
}

export const themeStore = new ThemeStore();
