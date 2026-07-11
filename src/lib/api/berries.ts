import type { Fetcher } from "./cache";
import { cachedFetch } from "./cache";
import { API_BASE } from "./constants";
import { berrySchema, namedApiResourceListSchema } from "./schemas";

export const fetchBerryList = (
  limit: number,
  offset: number,
  fetchFn: Fetcher = fetch
) =>
  cachedFetch(
    `${API_BASE}/berry?limit=${limit}&offset=${offset}`,
    (data) => namedApiResourceListSchema.parse(data),
    fetchFn
  );

export const fetchBerry = (name: string, fetchFn: Fetcher = fetch) =>
  cachedFetch(
    `${API_BASE}/berry/${name}`,
    (data) => berrySchema.parse(data),
    fetchFn
  );
