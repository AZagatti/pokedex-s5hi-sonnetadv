import { getPokemonList } from "$lib/api/client";
import { idFromUrl } from "$lib/utils/pokemon";

import type { PageLoad } from "./$types";

export const load: PageLoad = async ({ fetch }) => {
  const list = await getPokemonList(fetch, 100_000, 0);
  const entries = list.results.map((entry) => ({
    id: idFromUrl(entry.url),
    name: entry.name,
    url: entry.url,
  }));
  return { entries };
};
