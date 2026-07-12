const cache = new Map<string, Promise<unknown>>();

export const getCached = <T>(
  url: string,
  load: () => Promise<T>
): Promise<T> => {
  const hit = cache.get(url);
  if (hit) {
    return hit as Promise<T>;
  }
  const promise = (async (): Promise<T> => {
    try {
      return await load();
    } catch (error) {
      cache.delete(url);
      throw error;
    }
  })();
  cache.set(url, promise);
  return promise;
};

export const clearCache = (): void => {
  cache.clear();
};
