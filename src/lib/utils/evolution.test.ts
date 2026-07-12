import type { ChainLink } from "$lib/api/schemas";
import { describe, expect, it } from "vitest";

import { flattenEvolutionChain } from "./evolution";

const link = (
  name: string,
  minLevel: number | null,
  evolvesTo: ChainLink[] = []
): ChainLink => ({
  evolution_details:
    minLevel === null
      ? []
      : [{ item: null, min_level: minLevel, trigger: null }],
  evolves_to: evolvesTo,
  species: { name, url: `https://pokeapi.co/api/v2/pokemon-species/${name}/` },
});

describe(flattenEvolutionChain, () => {
  it("returns a single stage for a Pokemon with no evolutions", () => {
    const chain = link("ditto", null);
    expect(flattenEvolutionChain(chain)).toStrictEqual([
      [{ minLevel: null, name: "ditto" }],
    ]);
  });

  it("flattens a linear three-stage chain", () => {
    const chain = link("charmander", null, [
      link("charmeleon", 16, [link("charizard", 36)]),
    ]);
    expect(flattenEvolutionChain(chain)).toStrictEqual([
      [{ minLevel: null, name: "charmander" }],
      [{ minLevel: 16, name: "charmeleon" }],
      [{ minLevel: 36, name: "charizard" }],
    ]);
  });

  it("groups branching evolutions (e.g. Eevee) into the same stage", () => {
    const chain = link("eevee", null, [
      link("vaporeon", 1),
      link("jolteon", 1),
      link("flareon", 1),
    ]);
    const stages = flattenEvolutionChain(chain);
    expect(stages).toHaveLength(2);
    expect(stages[1].map((node) => node.name)).toStrictEqual([
      "vaporeon",
      "jolteon",
      "flareon",
    ]);
  });
});
