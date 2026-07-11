import type { Fetcher } from "./cache";
import { cachedFetch } from "./cache";
import { API_BASE } from "./constants";
import {
  evolutionChainSchema,
  generationSchema,
  namedApiResourceListSchema,
  pokemonSchema,
  pokemonSpeciesSchema,
  typeDetailSchema,
} from "./schemas";

export const fetchPokemonList = (
  limit: number,
  offset: number,
  fetchFn: Fetcher = fetch
) =>
  cachedFetch(
    `${API_BASE}/pokemon?limit=${limit}&offset=${offset}`,
    (data) => namedApiResourceListSchema.parse(data),
    fetchFn
  );

export const fetchPokemon = (name: string, fetchFn: Fetcher = fetch) =>
  cachedFetch(
    `${API_BASE}/pokemon/${name}`,
    (data) => pokemonSchema.parse(data),
    fetchFn
  );

export const fetchPokemonSpecies = (name: string, fetchFn: Fetcher = fetch) =>
  cachedFetch(
    `${API_BASE}/pokemon-species/${name}`,
    (data) => pokemonSpeciesSchema.parse(data),
    fetchFn
  );

export const fetchEvolutionChain = (url: string, fetchFn: Fetcher = fetch) =>
  cachedFetch(url, (data) => evolutionChainSchema.parse(data), fetchFn);

export const fetchGeneration = (id: number, fetchFn: Fetcher = fetch) =>
  cachedFetch(
    `${API_BASE}/generation/${id}`,
    (data) => generationSchema.parse(data),
    fetchFn
  );

export const fetchType = (name: string, fetchFn: Fetcher = fetch) =>
  cachedFetch(
    `${API_BASE}/type/${name}`,
    (data) => typeDetailSchema.parse(data),
    fetchFn
  );
