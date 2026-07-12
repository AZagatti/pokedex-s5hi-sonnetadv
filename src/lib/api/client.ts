import type { z } from "zod";

import { getCached } from "./cache";
import {
  berrySchema,
  evolutionChainSchema,
  generationSchema,
  itemSchema,
  namedApiResourceListSchema,
  pokemonSchema,
  pokemonSpeciesSchema,
  typeDetailSchema,
} from "./schemas";

export const API_BASE = "https://pokeapi.co/api/v2";

type FetchFn = typeof fetch;

const fetchJson = <T>(
  fetchFn: FetchFn,
  url: string,
  schema: z.ZodType<T>
): Promise<T> =>
  getCached(url, async () => {
    const response = await fetchFn(url);
    if (!response.ok) {
      throw new Error(`Request failed (${response.status}): ${url}`);
    }
    const data = await response.json();
    return schema.parse(data);
  });

export const getPokemonList = (
  fetchFn: FetchFn,
  limit: number,
  offset: number
) => {
  const url = `${API_BASE}/pokemon?limit=${limit}&offset=${offset}`;
  return fetchJson(fetchFn, url, namedApiResourceListSchema);
};

export const getPokemon = (fetchFn: FetchFn, nameOrId: string | number) => {
  const url = `${API_BASE}/pokemon/${nameOrId}`;
  return fetchJson(fetchFn, url, pokemonSchema);
};

export const getPokemonSpecies = (
  fetchFn: FetchFn,
  nameOrId: string | number
) => {
  const url = `${API_BASE}/pokemon-species/${nameOrId}`;
  return fetchJson(fetchFn, url, pokemonSpeciesSchema);
};

export const getEvolutionChain = (fetchFn: FetchFn, url: string) =>
  fetchJson(fetchFn, url, evolutionChainSchema);

export const getGeneration = (fetchFn: FetchFn, id: number) => {
  const url = `${API_BASE}/generation/${id}`;
  return fetchJson(fetchFn, url, generationSchema);
};

export const getType = (fetchFn: FetchFn, name: string) => {
  const url = `${API_BASE}/type/${name}`;
  return fetchJson(fetchFn, url, typeDetailSchema);
};

export const getBerryList = (
  fetchFn: FetchFn,
  limit: number,
  offset: number
) => {
  const url = `${API_BASE}/berry?limit=${limit}&offset=${offset}`;
  return fetchJson(fetchFn, url, namedApiResourceListSchema);
};

export const getBerry = (fetchFn: FetchFn, nameOrId: string | number) => {
  const url = `${API_BASE}/berry/${nameOrId}`;
  return fetchJson(fetchFn, url, berrySchema);
};

export const getItem = (fetchFn: FetchFn, nameOrId: string | number) => {
  const url = `${API_BASE}/item/${nameOrId}`;
  return fetchJson(fetchFn, url, itemSchema);
};
