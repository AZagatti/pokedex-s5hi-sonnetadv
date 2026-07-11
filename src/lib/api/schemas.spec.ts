import { describe, expect, it } from "vitest";

import {
  berrySchema,
  evolutionChainSchema,
  namedApiResourceListSchema,
  pokemonSchema,
} from "./schemas";

describe("namedApiResourceListSchema", () => {
  it("parses a PokeAPI list response and strips unknown fields", () => {
    const result = namedApiResourceListSchema.parse({
      count: 1351,
      extra: "ignored",
      next: "https://pokeapi.co/api/v2/pokemon?offset=2&limit=2",
      previous: null,
      results: [
        { name: "bulbasaur", url: "https://pokeapi.co/api/v2/pokemon/1/" },
      ],
    });
    expect(result.count).toBe(1351);
    expect(result.results).toHaveLength(1);
  });
});

describe("pokemonSchema", () => {
  it("parses a minimal valid pokemon payload", () => {
    const payload = {
      abilities: [
        {
          ability: {
            name: "static",
            url: "https://pokeapi.co/api/v2/ability/9/",
          },
          is_hidden: false,
          slot: 1,
        },
      ],
      cries: { latest: "cry.ogg", legacy: null },
      height: 4,
      id: 25,
      moves: [],
      name: "pikachu",
      species: {
        name: "pikachu",
        url: "https://pokeapi.co/api/v2/pokemon-species/25/",
      },
      sprites: {
        back_default: null,
        back_shiny: null,
        front_default: "front.png",
        front_shiny: null,
        other: { "official-artwork": { front_default: "art.png" } },
      },
      stats: [
        {
          base_stat: 35,
          stat: { name: "hp", url: "https://pokeapi.co/api/v2/stat/1/" },
        },
      ],
      types: [
        {
          slot: 1,
          type: { name: "electric", url: "https://pokeapi.co/api/v2/type/13/" },
        },
      ],
      weight: 60,
    };

    const result = pokemonSchema.parse(payload);
    expect(result.name).toBe("pikachu");
    expect(result.types[0]?.type.name).toBe("electric");
  });

  it("rejects a payload missing required fields", () => {
    expect(() => pokemonSchema.parse({ name: "pikachu" })).toThrow();
  });
});

describe("evolutionChainSchema", () => {
  it("parses a recursive evolution chain", () => {
    const result = evolutionChainSchema.parse({
      chain: {
        evolution_details: [],
        evolves_to: [
          {
            evolution_details: [
              {
                item: null,
                min_happiness: 220,
                min_level: null,
                trigger: { name: "level-up", url: "x" },
              },
            ],
            evolves_to: [],
            species: {
              name: "raichu",
              url: "https://pokeapi.co/api/v2/pokemon-species/26/",
            },
          },
        ],
        species: {
          name: "pichu",
          url: "https://pokeapi.co/api/v2/pokemon-species/172/",
        },
      },
    });
    expect(result.chain.evolves_to[0]?.species.name).toBe("raichu");
  });
});

describe("berrySchema", () => {
  it("parses a berry payload", () => {
    const result = berrySchema.parse({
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
    });
    expect(result.name).toBe("cheri");
  });
});
