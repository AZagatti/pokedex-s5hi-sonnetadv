import { describe, expect, it } from "vitest";

import { favoritesStore } from "./favorites.svelte";

describe("favorites store", () => {
  it("starts empty in a non-browser test environment", () => {
    expect(favoritesStore.names).toStrictEqual([]);
  });

  it("toggles a name in and out of the favorites list", () => {
    expect(favoritesStore.has("pikachu")).toBeFalsy();

    favoritesStore.toggle("pikachu");
    expect(favoritesStore.has("pikachu")).toBeTruthy();
    expect(favoritesStore.names).toContain("pikachu");

    favoritesStore.toggle("pikachu");
    expect(favoritesStore.has("pikachu")).toBeFalsy();
    expect(favoritesStore.names).not.toContain("pikachu");
  });

  it("supports multiple independent favorites", () => {
    favoritesStore.toggle("bulbasaur");
    favoritesStore.toggle("charmander");
    expect(favoritesStore.names).toStrictEqual(
      expect.arrayContaining(["bulbasaur", "charmander"])
    );

    favoritesStore.toggle("bulbasaur");
    expect(favoritesStore.has("bulbasaur")).toBeFalsy();
    expect(favoritesStore.has("charmander")).toBeTruthy();

    favoritesStore.toggle("charmander");
  });
});
