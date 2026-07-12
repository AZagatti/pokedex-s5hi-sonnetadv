import { describe, expect, it } from "vitest";

import {
  idFromUrl,
  paddedId,
  statTotal,
  toTitleCase,
  typeColor,
  typeTextColor,
} from "./pokemon";

describe(idFromUrl, () => {
  it("extracts the trailing numeric id from a PokeAPI resource url", () => {
    expect(idFromUrl("https://pokeapi.co/api/v2/pokemon/25/")).toBe(25);
  });

  it("handles urls without a trailing slash", () => {
    expect(idFromUrl("https://pokeapi.co/api/v2/pokemon/1")).toBe(1);
  });

  it("returns 0 when no numeric id is present", () => {
    expect(idFromUrl("https://pokeapi.co/api/v2/pokemon/")).toBe(0);
  });
});

describe(paddedId, () => {
  it("pads to 4 digits with a leading hash", () => {
    expect(paddedId(1)).toBe("#0001");
    expect(paddedId(25)).toBe("#0025");
    expect(paddedId(10_234)).toBe("#10234");
  });
});

describe(toTitleCase, () => {
  it("title-cases hyphenated PokeAPI names", () => {
    expect(toTitleCase("nidoran-f")).toBe("Nidoran F");
    expect(toTitleCase("charizard")).toBe("Charizard");
  });
});

describe(typeColor, () => {
  it("returns a known hex color for a valid type", () => {
    expect(typeColor("fire")).toBe("#EE8130");
  });

  it("falls back to a default color for an unknown type", () => {
    expect(typeColor("made-up")).toBe("#68A090");
  });
});

describe(typeTextColor, () => {
  it("picks dark text for light backgrounds like electric", () => {
    expect(typeTextColor("electric")).toBe("#14141a");
  });

  it("picks light text for dark backgrounds like dark", () => {
    expect(typeTextColor("dark")).toBe("#ffffff");
  });
});

describe(statTotal, () => {
  it("sums base_stat across all entries", () => {
    expect(
      statTotal([{ base_stat: 10 }, { base_stat: 20 }, { base_stat: 5 }])
    ).toBe(35);
  });

  it("returns 0 for an empty list", () => {
    expect(statTotal([])).toBe(0);
  });
});
