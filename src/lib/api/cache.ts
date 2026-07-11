const cache = new Map<string, unknown>();

export type Fetcher = typeof fetch;

export const cachedFetch = async <T>(
  url: string,
  parse: (data: unknown) => T,
  fetchFn: Fetcher = fetch
): Promise<T> => {
  const cached = cache.get(url);
  if (cached !== undefined) {
    return cached as T;
  }

  const response = await fetchFn(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${url}`);
  }

  const data = parse(await response.json());
  cache.set(url, data);
  return data;
};

export const clearApiCache = (): void => cache.clear();
