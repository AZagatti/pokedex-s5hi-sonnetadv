import { describe, expect, it, vi } from "vitest";

import { getCached } from "./cache";

describe(getCached, () => {
  it("only calls the loader once for concurrent requests to the same url", async () => {
    const loader = vi
      .fn<() => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    const url = `https://example.test/concurrent-${Math.random()}`;

    const [first, second] = await Promise.all([
      getCached(url, loader),
      getCached(url, loader),
    ]);

    expect(loader).toHaveBeenCalledOnce();
    expect(first).toBe(second);
  });

  it("reuses the cached value for later calls to the same url", async () => {
    const loader = vi.fn<() => Promise<string>>().mockResolvedValue("value");
    const url = `https://example.test/reuse-${Math.random()}`;

    await getCached(url, loader);
    await getCached(url, loader);

    expect(loader).toHaveBeenCalledOnce();
  });

  it("evicts the entry on failure so a later call can retry", async () => {
    const url = `https://example.test/retry-${Math.random()}`;
    const failing = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new Error("boom"));

    await expect(getCached(url, failing)).rejects.toThrow("boom");

    const succeeding = vi
      .fn<() => Promise<string>>()
      .mockResolvedValue("recovered");
    await expect(getCached(url, succeeding)).resolves.toBe("recovered");
    expect(succeeding).toHaveBeenCalledOnce();
  });
});
