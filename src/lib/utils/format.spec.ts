import { describe, expect, it } from "vitest";

import { capitalize, formatDexNumber, formatPokemonName } from "./format";

describe("formatDexNumber", () => {
  it("pads to four digits", () => {
    expect(formatDexNumber(1)).toBe("#0001");
    expect(formatDexNumber(25)).toBe("#0025");
    expect(formatDexNumber(1010)).toBe("#1010");
  });
});

describe("capitalize", () => {
  it("upper-cases the first letter only", () => {
    expect(capitalize("bulbasaur")).toBe("Bulbasaur");
    expect(capitalize("")).toBe("");
  });
});

describe("formatPokemonName", () => {
  it("capitalizes each hyphen-separated part and joins with a space", () => {
    expect(formatPokemonName("mr-mime")).toBe("Mr Mime");
    expect(formatPokemonName("pikachu")).toBe("Pikachu");
  });
});
