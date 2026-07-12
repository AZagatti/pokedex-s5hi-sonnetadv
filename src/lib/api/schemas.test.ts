import { describe, expect, it } from "vitest";
import { ZodError } from "zod";

import {
  berrySchema,
  evolutionChainSchema,
  generationSchema,
  namedApiResourceListSchema,
  pokemonSchema,
  typeDetailSchema,
} from "./schemas";

describe("pokemon schema", () => {
  it("parses a minimal real-shaped PokeAPI pokemon response", () => {
    const sample = {
      abilities: [
        { ability: { name: "static", url: "x" }, is_hidden: false, slot: 1 },
      ],
      base_experience: 112,
      cries: { latest: "cry.ogg", legacy: null },
      height: 4,
      id: 25,
      moves: [{ move: { name: "thunder-shock", url: "x" } }],
      name: "pikachu",
      order: 35,
      species: {
        name: "pikachu",
        url: "https://pokeapi.co/api/v2/pokemon-species/25/",
      },
      sprites: {
        back_default: null,
        back_shiny: null,
        front_default: "front.png",
        front_shiny: "front-shiny.png",
        other: {
          "official-artwork": { front_default: "artwork.png" },
        },
      },
      stats: [{ base_stat: 35, effort: 0, stat: { name: "hp", url: "x" } }],
      types: [
        {
          slot: 1,
          type: { name: "electric", url: "https://pokeapi.co/api/v2/type/13/" },
        },
      ],
      weight: 60,
    };

    const parsed = pokemonSchema.parse(sample);
    expect(parsed.name).toBe("pikachu");
    expect(parsed.sprites.other?.["official-artwork"]?.front_default).toBe(
      "artwork.png"
    );
  });

  it("rejects a response missing required fields", () => {
    expect(() => pokemonSchema.parse({ name: "incomplete" })).toThrow(ZodError);
  });
});

describe("evolution chain schema", () => {
  it("parses a recursive branching evolution chain (Eevee-shaped)", () => {
    const sample = {
      chain: {
        evolution_details: [],
        evolves_to: [
          {
            evolution_details: [
              {
                item: { name: "water-stone", url: "x" },
                min_level: null,
                trigger: { name: "use-item", url: "x" },
              },
            ],
            evolves_to: [],
            species: { name: "vaporeon", url: "x" },
          },
          {
            evolution_details: [{ item: null, min_level: null, trigger: null }],
            evolves_to: [],
            species: { name: "jolteon", url: "x" },
          },
        ],
        species: { name: "eevee", url: "x" },
      },
      id: 67,
    };

    const parsed = evolutionChainSchema.parse(sample);
    expect(parsed.chain.evolves_to).toHaveLength(2);
    expect(parsed.chain.evolves_to[0].species.name).toBe("vaporeon");
  });
});

describe("berry schema", () => {
  it("parses a minimal real-shaped berry response", () => {
    const sample = {
      firmness: { name: "soft", url: "x" },
      flavors: [{ flavor: { name: "spicy", url: "x" }, potency: 10 }],
      growth_time: 3,
      id: 1,
      item: { name: "cheri-berry", url: "x" },
      max_harvest: 5,
      name: "cheri",
      natural_gift_power: 60,
      natural_gift_type: { name: "fire", url: "x" },
      size: 20,
      smoothness: 25,
      soil_dryness: 15,
    };

    expect(() => berrySchema.parse(sample)).not.toThrow();
  });
});

describe("generationSchema and typeDetailSchema", () => {
  it("parses generation and type list responses", () => {
    expect(() =>
      generationSchema.parse({
        id: 1,
        name: "generation-i",
        pokemon_species: [{ name: "bulbasaur", url: "x" }],
      })
    ).not.toThrow();

    expect(() =>
      typeDetailSchema.parse({
        id: 10,
        name: "fire",
        pokemon: [{ pokemon: { name: "charmander", url: "x" }, slot: 1 }],
      })
    ).not.toThrow();
  });
});

describe("named api resource list schema", () => {
  it("parses a paginated list response", () => {
    const parsed = namedApiResourceListSchema.parse({
      count: 1302,
      next: "https://pokeapi.co/api/v2/pokemon?offset=1",
      previous: null,
      results: [{ name: "bulbasaur", url: "x" }],
    });
    expect(parsed.count).toBe(1302);
  });
});
