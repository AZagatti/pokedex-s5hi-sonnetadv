const cache = new Map<string, Promise<unknown>>();

export type Fetcher = typeof fetch;

const load = async <T>(
  url: string,
  parse: (data: unknown) => T,
  fetchFn: Fetcher
): Promise<T> => {
  const response = await fetchFn(url);
  if (!response.ok) {
    throw new Error(`Request failed: ${response.status} ${url}`);
  }
  return parse(await response.json());
};

export const cachedFetch = async <T>(
  url: string,
  parse: (data: unknown) => T,
  fetchFn: Fetcher = fetch
): Promise<T> => {
  const cached = cache.get(url);
  if (cached) {
    return cached as Promise<T>;
  }

  // Store the in-flight promise (not just the resolved value) so concurrent
  // callers for the same url share one request instead of racing duplicates.
  const promise = load(url, parse, fetchFn);
  cache.set(url, promise);

  try {
    return await promise;
  } catch (error) {
    cache.delete(url);
    throw error;
  }
};

export const clearApiCache = (): void => cache.clear();
