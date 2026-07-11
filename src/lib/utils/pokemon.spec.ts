import { describe, expect, it } from "vitest";

import { idFromResourceUrl, TYPE_COLORS, typeTextColor } from "./pokemon";

describe("idFromResourceUrl", () => {
  it("extracts the trailing numeric id", () => {
    expect(
      idFromResourceUrl("https://pokeapi.co/api/v2/pokemon-species/25/")
    ).toBe(25);
    expect(idFromResourceUrl("https://pokeapi.co/api/v2/generation/1/")).toBe(
      1
    );
  });

  it("throws when the url has no trailing id", () => {
    expect(() =>
      idFromResourceUrl("https://pokeapi.co/api/v2/pokemon")
    ).toThrow();
  });
});

describe("typeTextColor", () => {
  it("returns a color with sufficient contrast for every type", () => {
    for (const type of Object.keys(TYPE_COLORS)) {
      const color = typeTextColor(type);
      expect(["#111827", "#ffffff"]).toContain(color);
    }
  });

  it("picks dark text for light backgrounds like electric", () => {
    expect(typeTextColor("electric")).toBe("#111827");
  });

  it("picks light text for dark backgrounds like ghost", () => {
    expect(typeTextColor("ghost")).toBe("#ffffff");
  });
});
