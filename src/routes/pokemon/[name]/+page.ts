import {
  getEvolutionChain,
  getPokemon,
  getPokemonSpecies,
} from "$lib/api/client";
import { flattenEvolutionChain } from "$lib/utils/evolution";
import { error } from "@sveltejs/kit";

import type { PageLoad } from "./$types";

export const prerender = false;

export const load: PageLoad = async ({ fetch, params }) => {
  let pokemon: Awaited<ReturnType<typeof getPokemon>>;
  try {
    pokemon = await getPokemon(fetch, params.name);
  } catch {
    error(404, `Pokémon "${params.name}" not found`);
  }

  const species = await getPokemonSpecies(fetch, pokemon.species.name).catch(
    () => null
  );
  const evolutionChain = species?.evolution_chain
    ? await getEvolutionChain(fetch, species.evolution_chain.url).catch(
        () => null
      )
    : null;

  const stages = evolutionChain
    ? flattenEvolutionChain(evolutionChain.chain)
    : [];
  const stageNames = [...new Set(stages.flat().map((node) => node.name))];
  const stageSprites = Object.fromEntries(
    await Promise.all(
      stageNames.map(async (name) => {
        const stagePokemon = await getPokemon(fetch, name).catch(() => null);
        return [name, stagePokemon?.sprites.front_default ?? null] as const;
      })
    )
  );

  return { evolutionStages: stages, pokemon, species, stageSprites };
};
