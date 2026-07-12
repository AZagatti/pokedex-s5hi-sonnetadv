import { describe, expect, it, vi } from "vitest";

import { cachedFetch } from "./cache";

const jsonResponse = (body: unknown) => Response.json(body);

const identity = (data: unknown) => data;
const valueOf = (data: unknown) => (data as { value: number }).value;

describe("cachedFetch", () => {
  it("only calls the fetcher once for the same url", async () => {
    const fetchFn = vi.fn().mockResolvedValue(jsonResponse({ value: 42 }));

    const first = await cachedFetch("https://example.test/a", valueOf, fetchFn);
    const second = await cachedFetch(
      "https://example.test/a",
      valueOf,
      fetchFn
    );

    expect(first).toBe(42);
    expect(second).toBe(42);
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });

  it("throws and does not cache on a non-ok response", async () => {
    const fetchFn = vi
      .fn()
      .mockResolvedValue(new Response(null, { status: 404 }));

    await expect(
      cachedFetch("https://example.test/missing", identity, fetchFn)
    ).rejects.toThrow();
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });

  it("dedupes concurrent in-flight requests for the same url", async () => {
    const fetchFn = vi.fn().mockResolvedValue(jsonResponse({ value: 7 }));

    const [first, second] = await Promise.all([
      cachedFetch("https://example.test/concurrent", valueOf, fetchFn),
      cachedFetch("https://example.test/concurrent", valueOf, fetchFn),
    ]);

    expect(first).toBe(7);
    expect(second).toBe(7);
    expect(fetchFn).toHaveBeenCalledTimes(1);
  });
});
