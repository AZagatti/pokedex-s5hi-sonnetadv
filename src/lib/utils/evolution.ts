import type { ChainLink } from "$lib/api/schemas";

export interface EvolutionNode {
  name: string;
  minLevel: number | null;
}

export type EvolutionStage = EvolutionNode[];

export const flattenEvolutionChain = (chain: ChainLink): EvolutionStage[] => {
  const stages: EvolutionStage[] = [
    [{ minLevel: null, name: chain.species.name }],
  ];
  let currentLinks: ChainLink[] = [chain];

  while (currentLinks.some((link) => link.evolves_to.length > 0)) {
    const nextLinks = currentLinks.flatMap((link) => link.evolves_to);
    stages.push(
      nextLinks.map((link) => ({
        minLevel: link.evolution_details[0]?.min_level ?? null,
        name: link.species.name,
      }))
    );
    currentLinks = nextLinks;
  }

  return stages;
};
