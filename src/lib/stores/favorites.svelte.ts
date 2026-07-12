import { browser } from "$app/environment";

const STORAGE_KEY = "pokedex-favorites";

const readStored = (): string[] => {
  if (!browser) {
    return [];
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
};

class FavoritesStore {
  names = $state<string[]>(readStored());

  constructor() {
    if (browser) {
      $effect.root(() => {
        $effect(() => {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(this.names));
        });
      });
    }
  }

  has(name: string): boolean {
    return this.names.includes(name);
  }

  toggle(name: string) {
    this.names = this.has(name)
      ? this.names.filter((entry) => entry !== name)
      : [...this.names, name];
  }
}

export const favoritesStore = new FavoritesStore();
