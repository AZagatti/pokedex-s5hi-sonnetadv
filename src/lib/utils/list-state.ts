export type SortMode = "dex" | "stat-total";

export interface PokedexEntry {
  name: string;
  url: string;
  id: number;
}

export const mapWithConcurrency = async <T, R>(
  items: T[],
  limit: number,
  mapper: (item: T) => Promise<R>
): Promise<R[]> => {
  const results: R[] = Array.from({ length: items.length });
  let cursor = 0;

  const worker = async (): Promise<void> => {
    while (cursor < items.length) {
      const index = cursor;
      cursor += 1;
      // oxlint-disable-next-line no-await-in-loop -- intentional: bounds concurrency to `limit` workers pulling from a shared cursor
      results[index] = await mapper(items[index]);
    }
  };

  const workers = Array.from({ length: Math.min(limit, items.length) }, () =>
    worker()
  );
  await Promise.all(workers);
  return results;
};
