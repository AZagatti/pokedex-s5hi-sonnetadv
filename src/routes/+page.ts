import { fetchPokemonList } from "$lib/api/pokemon";
import { idFromResourceUrl } from "$lib/utils/pokemon";

import type { PageLoad } from "./$types";

// The PokeAPI /pokemon list also includes mega/gmax/regional-form variants
// (ids up into the 10000s) alongside the 1025 canonical national-dex entries.
// We only want the canonical roster in the main grid, so cap by id.
const NATIONAL_DEX_SIZE = 1025;

export const load: PageLoad = async ({ fetch }) => {
  const list = await fetchPokemonList(NATIONAL_DEX_SIZE, 0, fetch);
  const entries = list.results
    .map((entry) => ({ ...entry, id: idFromResourceUrl(entry.url) }))
    .filter((entry) => entry.id <= NATIONAL_DEX_SIZE)
    .toSorted((a, b) => a.id - b.id);

  return { entries };
};
