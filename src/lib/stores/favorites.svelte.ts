const STORAGE_KEY = "pokedex-favorites";

const readInitialFavorites = (): string[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed)
      ? parsed.filter((v) => typeof v === "string")
      : [];
  } catch {
    return [];
  }
};

const writeFavorites = (names: string[]): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(names));
  } catch {
    // storage unavailable (private mode, disabled cookies, etc.) — no-op
  }
};

class FavoritesStore {
  names = $state<string[]>([]);

  constructor() {
    if (typeof localStorage !== "undefined") {
      this.names = readInitialFavorites();
    }
  }

  has(name: string): boolean {
    return this.names.includes(name);
  }

  toggle(name: string): void {
    this.names = this.has(name)
      ? this.names.filter((entry) => entry !== name)
      : [...this.names, name];
    writeFavorites(this.names);
  }
}

export const favoritesStore = new FavoritesStore();
